// ============================================================
// THEATER SELECTION PAGE - CineFest
// ============================================================
// Shows available theaters with showtimes
// TO ADD MORE THEATERS: Edit the theaters array in src/data/appData.ts
// TO CHANGE DATE: Modify the date display below
// ---------------------------------------------------------------

import { useNavigate } from 'react-router';
import { ArrowLeft, MapPin, Star, Car, Coffee } from 'lucide-react';
import { theaters } from '@/data/appData';
import { useBooking } from '@/hooks/useBooking';

export default function TheaterSelect() {
  const navigate = useNavigate();
  const { setTheater, setShowtime } = useBooking();

  /** Handle showtime selection */
  const handleSelectShowtime = (theater: typeof theaters[0], showtime: typeof theater.showtimes[0]) => {
    setTheater(theater);
    setShowtime(showtime);
    navigate('/seats');
  };

  /** Get period color */
  const getPeriodColor = (period: string) => {
    switch (period) {
      case 'morning': return 'text-yellow-400';
      case 'afternoon': return 'text-orange-400';
      case 'evening': return 'text-blue-400';
      case 'night': return 'text-purple-400';
      default: return 'text-gray-400';
    }
  };

  /** Get period dot color */
  const getPeriodDot = (period: string) => {
    switch (period) {
      case 'morning': return 'bg-yellow-400';
      case 'afternoon': return 'bg-orange-400';
      case 'evening': return 'bg-blue-400';
      case 'night': return 'bg-purple-400';
      default: return 'bg-gray-400';
    }
  };

  return (
    <div className="min-h-screen bg-[#1a1a2e] pb-6">
      {/* Header */}
      <div className="px-5 pt-6 pb-4 flex items-center gap-4">
        <button
          onClick={() => navigate(-1)}
          className="w-10 h-10 rounded-full bg-[#16213e] flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <div>
          <h1 className="text-xl font-bold text-yellow-400">Select Theater</h1>
          {/* TO CHANGE DATE: Edit this */}
          <p className="text-gray-400 text-sm">Today, {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</p>
        </div>
      </div>

      {/* Theaters List */}
      <div className="px-5 space-y-4">
        {theaters.map((theater) => (
          <div key={theater.id} className="bg-[#16213e] rounded-2xl p-5">
            {/* Theater Info */}
            <h3 className="text-white font-bold text-lg mb-2">{theater.name}</h3>
            <div className="flex items-center gap-4 mb-3">
              <span className="flex items-center gap-1 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-emerald-400" />
                {theater.distance}
              </span>
              <span className="flex items-center gap-1 text-gray-400 text-sm">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                {theater.rating}
              </span>
            </div>

            {/* Amenities */}
            <div className="flex gap-2 mb-4">
              {theater.amenities.map((amenity) => (
                <span key={amenity} className="w-8 h-8 rounded-lg bg-[#0f3460] flex items-center justify-center">
                  {amenity === 'parking' ? (
                    <Car className="w-4 h-4 text-gray-400" />
                  ) : (
                    <Coffee className="w-4 h-4 text-gray-400" />
                  )}
                </span>
              ))}
            </div>

            {/* Showtimes Grouped by Period */}
            {(['morning', 'afternoon', 'evening', 'night'] as const).map((period) => {
              const periodShowtimes = theater.showtimes.filter(st => st.period === period);
              if (periodShowtimes.length === 0) return null;

              return (
                <div key={period} className="mb-3">
                  {/* Period Label */}
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`w-2 h-2 rounded-full ${getPeriodDot(period)}`} />
                    <span className={`text-sm capitalize ${getPeriodColor(period)}`}>
                      {period}
                    </span>
                  </div>
                  {/* Time Buttons */}
                  <div className="flex flex-wrap gap-2">
                    {periodShowtimes.map((showtime) => (
                      <button
                        key={showtime.id}
                        onClick={() => handleSelectShowtime(theater, showtime)}
                        className="bg-[#0f3460] hover:bg-emerald-600 text-emerald-400 hover:text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors"
                      >
                        {showtime.time}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
