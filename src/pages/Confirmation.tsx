// ============================================================
// TICKET CONFIRMATION PAGE - CineFest
// ============================================================
// Shows booking confirmation with ticket details
// QR Code is generated for the booking
// TO CUSTOMIZE TICKET: Edit the layout below
// ---------------------------------------------------------------

import { useNavigate, useLocation } from 'react-router';
import { CheckCircle } from 'lucide-react';
import { useBooking } from '@/hooks/useBooking';

export default function Confirmation() {
  const navigate = useNavigate();
  const location = useLocation();
  const { booking } = useBooking();
  const bookingId = (location.state as { bookingId?: string })?.bookingId || 'N/A';

  /** Generate a simple QR code data URL */
  const generateQR = () => {
    // In production, use a proper QR code library
    // For demo, we create a canvas-based pattern
    const canvas = document.createElement('canvas');
    canvas.width = 200;
    canvas.height = 200;
    const ctx = canvas.getContext('2d');
    if (!ctx) return '';

    // White background
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, 200, 200);

    // Draw QR-like pattern
    ctx.fillStyle = 'black';
    const cellSize = 10;
    for (let x = 0; x < 20; x++) {
      for (let y = 0; y < 20; y++) {
        // Create a deterministic pattern based on booking ID
        const seed = bookingId.charCodeAt((x * 20 + y) % bookingId.length) || 1;
        if (seed % 3 === 0 || x === 0 || x === 19 || y === 0 || y === 19 ||
            (x < 4 && y < 4) || (x > 15 && y < 4) || (x < 4 && y > 15)) {
          // Position markers (corners)
          if ((x < 5 && y < 5) || (x > 14 && y < 5) || (x < 5 && y > 14)) {
            if ((x > 1 && x < 4 && y > 1 && y < 4) ||
                (x > 15 && x < 18 && y > 1 && y < 4) ||
                (x > 1 && x < 4 && y > 15 && y < 18)) {
              continue; // Inner white space
            }
          }
          ctx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
        }
      }
    }

    return canvas.toDataURL();
  };

  const qrDataUrl = generateQR();

  return (
    <div className="min-h-screen bg-[#1a1a2e] flex flex-col items-center px-6 py-12">
      {/* Success Icon */}
      <div className="w-20 h-20 rounded-full bg-emerald-500 flex items-center justify-center mb-6">
        <CheckCircle className="w-12 h-12 text-white" />
      </div>

      {/* Success Message */}
      <h1 className="text-3xl font-bold text-yellow-400 mb-2">
        Ticket Confirmed!
      </h1>
      <p className="text-gray-400 text-center mb-8 max-w-xs">
        Your seats have been booked successfully. Enjoy the movie!
      </p>

      {/* Ticket Card */}
      <div className="w-full max-w-sm bg-white rounded-3xl overflow-hidden mb-8">
        {/* Ticket Header */}
        <div className="p-5 border-b border-dashed border-gray-200">
          <h2 className="text-black font-bold text-xl mb-1">
            {booking.movie?.title}
          </h2>
          <p className="text-gray-500 text-sm">{booking.theater?.name}</p>
        </div>

        {/* Ticket Details */}
        <div className="p-5 flex items-center justify-between">
          <div className="text-center">
            <p className="text-gray-500 text-xs mb-1">Date</p>
            <p className="text-black font-bold">
              {new Date(booking.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
            </p>
          </div>
          <div className="text-center">
            <p className="text-gray-500 text-xs mb-1">Time</p>
            <p className="text-black font-bold">{booking.showtime?.time}</p>
          </div>
          <div className="text-center">
            <p className="text-gray-500 text-xs mb-1">Seats</p>
            <p className="text-emerald-600 font-bold">
              {booking.seats.join(', ')}
            </p>
          </div>
        </div>

        {/* Notch decorations */}
        <div className="relative h-4">
          <div className="absolute left-0 top-0 w-4 h-4 bg-[#1a1a2e] rounded-full -translate-x-1/2" />
          <div className="absolute right-0 top-0 w-4 h-4 bg-[#1a1a2e] rounded-full translate-x-1/2" />
          <div className="absolute inset-x-4 top-1/2 border-t-2 border-dashed border-gray-200" />
        </div>

        {/* QR Code */}
        <div className="p-5 flex items-center justify-center">
          <div className="bg-black p-3 rounded-xl">
            <img
              src={qrDataUrl}
              alt="Booking QR Code"
              className="w-32 h-32"
            />
          </div>
        </div>

        {/* Booking ID */}
        <p className="text-center text-gray-400 text-xs pb-4">
          Booking ID: {bookingId}
        </p>
      </div>

      {/* Back to Home Button */}
      <button
        onClick={() => navigate('/home')}
        className="w-full max-w-sm bg-transparent border border-gray-600 text-white font-semibold py-4 rounded-2xl hover:bg-gray-800 transition-colors"
      >
        Back to Home
      </button>
    </div>
  );
}
