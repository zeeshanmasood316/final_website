// ============================================================
// SEAT SELECTION PAGE - CineFest
// ============================================================
// Interactive seat map for choosing seats
// TO MODIFY SEAT LAYOUT: Edit SEAT_ROWS and SEATS_PER_ROW in src/data/appData.ts
// TO CHANGE SEAT PRICE: Edit SEAT_PRICE in src/data/appData.ts
// TO SET PRE-BOOKED SEATS: Edit PRE_BOOKED_SEATS in src/data/appData.ts
// ---------------------------------------------------------------

import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SEAT_ROWS, SEATS_PER_ROW, PRE_BOOKED_SEATS } from '@/data/appData';
import { useBooking } from '@/hooks/useBooking';

export default function SeatSelect() {
  const navigate = useNavigate();
  const { booking, toggleSeat, getTotalPrice } = useBooking();
  const [bookedSeats] = useState<string[]>(PRE_BOOKED_SEATS);

  // Generate seat grid
  const seatGrid = useMemo(() => {
    return SEAT_ROWS.map(row => ({
      row,
      seats: Array.from({ length: SEATS_PER_ROW }, (_, i) => {
        const seatId = `${row}${i + 1}`;
        return {
          id: seatId,
          row,
          number: i + 1,
          status: bookedSeats.includes(seatId)
            ? 'booked' as const
            : booking.seats.includes(seatId)
            ? 'selected' as const
            : 'available' as const,
        };
      }),
    }));
  }, [bookedSeats, booking.seats]);

  /** Handle seat click */
  const handleSeatClick = (seatId: string, status: string) => {
    if (status === 'booked') return; // Can't select booked seats
    toggleSeat(seatId);
  };

  /** Get seat background color */
  const getSeatColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400';
      case 'booked': return 'bg-red-500/40 border-red-500/50 text-red-400 cursor-not-allowed';
      case 'selected': return 'bg-yellow-400 border-yellow-400 text-black';
      default: return '';
    }
  };

  const totalPrice = getTotalPrice();
  const seatCount = booking.seats.length;

  return (
    <div className="min-h-screen bg-[#1a1a2e] pb-28">
      {/* Header */}
      <div className="px-5 pt-6 pb-4 flex items-center gap-4">
        <button
          onClick={() => navigate(-1)}
          className="w-10 h-10 rounded-full bg-[#16213e] flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <div>
          <h1 className="text-xl font-bold text-yellow-400">Select Seats</h1>
          <p className="text-gray-400 text-sm">
            {booking.theater?.name} • {booking.showtime?.time}
          </p>
        </div>
      </div>

      {/* Screen Indicator */}
      <div className="px-8 mb-8">
        <div className="h-8 bg-gradient-to-b from-cyan-400/30 to-transparent rounded-t-full flex items-center justify-center">
          <span className="text-gray-500 text-xs">Screen this way</span>
        </div>
      </div>

      {/* Seat Grid */}
      <div className="px-4">
        <div className="space-y-3">
          {seatGrid.map((row) => (
            <div key={row.row} className="flex items-center justify-center gap-2">
              {/* Row Label */}
              <span className="text-gray-600 text-xs w-4 text-center">{row.row}</span>
              {/* Seats */}
              <div className="flex gap-2">
                {row.seats.map((seat) => (
                  <button
                    key={seat.id}
                    onClick={() => handleSeatClick(seat.id, seat.status)}
                    disabled={seat.status === 'booked'}
                    className={`w-9 h-9 rounded-lg border text-xs font-semibold flex items-center justify-center transition-all active:scale-90 ${getSeatColor(seat.status)}`}
                  >
                    {seat.number}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 mt-8">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-emerald-500/20 border border-emerald-500/50" />
          <span className="text-gray-400 text-xs">Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-red-500/40 border border-red-500/50" />
          <span className="text-gray-400 text-xs">Booked</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-yellow-400 border border-yellow-400" />
          <span className="text-gray-400 text-xs">Selected</span>
        </div>
      </div>

      {/* Bottom Summary */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#16213e] border-t border-gray-800 p-5 z-50">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-400 text-sm">
              {seatCount} Seat{seatCount !== 1 ? 's' : ''} Selected
            </p>
            <p className="text-yellow-400 text-2xl font-bold">
              &#8360;{totalPrice}
            </p>
          </div>
          <button
            onClick={() => navigate('/payment')}
            disabled={seatCount === 0}
            className="bg-red-600 hover:bg-red-700 disabled:bg-gray-700 disabled:text-gray-500 text-white font-bold px-8 py-4 rounded-2xl flex items-center gap-2 transition-colors"
          >
            Proceed
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
