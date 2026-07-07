// ============================================================
// MY TICKETS PAGE - CineFest
// ============================================================
// Shows user's booking history
// Data is loaded from the CSV file via API
// TO ADD FILTERING: Add search/filter controls below
// ---------------------------------------------------------------

import { useNavigate } from 'react-router';
import { ArrowLeft, Ticket, Calendar, Clock, MapPin } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { trpc } from '@/providers/trpc';

export default function Tickets() {
  const navigate = useNavigate();
  const { user } = useAuth();

  // Fetch user's bookings from CSV
  const { data: bookings, isLoading } = trpc.booking.getByUser.useQuery(
    { phone: user?.phone || '' },
    { enabled: !!user?.phone }
  );

  return (
    <div className="min-h-screen bg-[#1a1a2e] pb-20">
      {/* Header */}
      <div className="px-5 pt-6 pb-4 flex items-center gap-4">
        <button
          onClick={() => navigate('/home')}
          className="w-10 h-10 rounded-full bg-[#16213e] flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-xl font-bold text-yellow-400">My Tickets</h1>
      </div>

      {/* Content */}
      <div className="px-5">
        {/* Not logged in */}
        {!user && (
          <div className="flex flex-col items-center justify-center py-20">
            <Ticket className="w-16 h-16 text-gray-600 mb-4" />
            <p className="text-gray-400 text-center">Please login to see your tickets</p>
            <button
              onClick={() => navigate('/login')}
              className="mt-4 bg-yellow-400 text-black font-semibold px-6 py-3 rounded-xl"
            >
              Login
            </button>
          </div>
        )}

        {/* Loading */}
        {isLoading && (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {/* No tickets */}
        {user && !isLoading && (!bookings || bookings.length === 0) && (
          <div className="flex flex-col items-center justify-center py-20">
            <Ticket className="w-16 h-16 text-gray-600 mb-4" />
            <p className="text-gray-400 text-center">No tickets yet</p>
            <button
              onClick={() => navigate('/home')}
              className="mt-4 bg-yellow-400 text-black font-semibold px-6 py-3 rounded-xl"
            >
              Book Now
            </button>
          </div>
        )}

        {/* Ticket List */}
        {bookings && bookings.length > 0 && (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-[#16213e] rounded-2xl p-5 relative overflow-hidden"
              >
                {/* Status Badge */}
                <span className={`absolute top-4 right-4 text-xs px-2 py-1 rounded-full font-medium ${
                  booking.status === 'confirmed'
                    ? 'bg-emerald-500/20 text-emerald-400'
                    : booking.status === 'pending'
                    ? 'bg-yellow-500/20 text-yellow-400'
                    : 'bg-red-500/20 text-red-400'
                }`}>
                  {booking.status}
                </span>

                {/* Movie Title */}
                <h3 className="text-white font-bold text-lg mb-3 pr-20">
                  {booking.movieTitle}
                </h3>

                {/* Theater */}
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-emerald-400" />
                  <span className="text-gray-400 text-sm">{booking.theaterName}</span>
                </div>

                {/* Date & Time */}
                <div className="flex items-center gap-4 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4 text-yellow-400" />
                    <span className="text-gray-400 text-sm">{booking.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4 text-blue-400" />
                    <span className="text-gray-400 text-sm">{booking.time}</span>
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t border-gray-700 my-3" />

                {/* Bottom Row */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-xs">Seats</p>
                    <p className="text-white font-medium text-sm">
                      {booking.seats.replace(/;/g, ', ')}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-500 text-xs">Amount</p>
                    <p className="text-yellow-400 font-bold">
                      &#8360;{booking.totalAmount}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
