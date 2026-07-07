// ============================================================
// PAYMENT PROCESSING PAGE - CineFest
// ============================================================
// Handles all 4 payment methods: Bank Card, Easypaisa, JazzCash, UPI
// Pakistani calling code: +92 (pre-filled)
// TO MODIFY PAYMENT FIELDS: Edit the respective method section below
// ---------------------------------------------------------------

import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, CreditCard } from 'lucide-react';
import { paymentMethods, PAKISTAN_CALLING_CODE } from '@/data/appData';
import { useBooking } from '@/hooks/useBooking';
import { useAuth } from '@/hooks/useAuth';
import { trpc } from '@/providers/trpc';

export default function PaymentProcess() {
  const { methodId } = useParams<{ methodId: string }>();
  const navigate = useNavigate();
  const { booking, getTotalPrice } = useBooking();
  const { user } = useAuth();
  const totalPrice = getTotalPrice();

  // Form states
  const [phone, setPhone] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardName, setCardName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  // Get payment method details
  const method = paymentMethods.find(m => m.id === methodId);

  // tRPC mutation
  const createBooking = trpc.booking.create.useMutation();

  // Method config
  const methodConfig = {
    bank_card: {
      title: 'Bank Card Payment',
      subtitle: 'Visa, Mastercard',
      color: '#3B82F6',
      cardLabel: 'BANK CARD',
    },
    easypaisa: {
      title: 'Easypaisa Payment',
      subtitle: 'Pay via Mobile Wallet',
      color: '#10B981',
      cardLabel: 'EASYPAISA',
    },
    jazzcash: {
      title: 'JazzCash Payment',
      subtitle: 'Pay via Mobile Wallet',
      color: '#EF4444',
      cardLabel: 'JAZZCASH',
    },
    upi: {
      title: 'UPI Payment',
      subtitle: 'Google Pay, PhonePe, Paytm',
      color: '#F97316',
      cardLabel: 'UPI',
    },
  };

  const config = methodConfig[methodId as keyof typeof methodConfig];

  if (!method || !config) {
    return (
      <div className="min-h-screen bg-[#1a1a2e] flex items-center justify-center">
        <p className="text-white">Invalid payment method</p>
      </div>
    );
  }

  /** Handle payment submission */
  const handlePay = async () => {
    setError('');

    // Validation
    if (methodId === 'bank_card') {
      if (cardNumber.length < 16) { setError('Enter valid card number'); return; }
      if (expiry.length < 4) { setError('Enter valid expiry date'); return; }
      if (cvv.length < 3) { setError('Enter valid CVV'); return; }
      if (!cardName.trim()) { setError('Enter cardholder name'); return; }
    } else {
      if (phone.length < 10) { setError('Enter valid mobile number'); return; }
    }

    setIsProcessing(true);

    try {
      // Create booking via API
      const result = await createBooking.mutateAsync({
        userPhone: user?.phone || `${PAKISTAN_CALLING_CODE}${phone}`,
        movieId: booking.movie?.id || '',
        movieTitle: booking.movie?.title || '',
        theaterName: booking.theater?.name || '',
        date: booking.date,
        time: booking.showtime?.time || '',
        seats: booking.seats,
        totalAmount: totalPrice,
        paymentMethod: method.name,
      });

      if (result.success) {
        // Navigate to confirmation
        navigate('/confirmation', { state: { bookingId: result.booking.id } });
      }
    } catch {
      setError('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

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
          <h1 className="text-xl font-bold text-yellow-400">{config.title}</h1>
          <p className="text-gray-400 text-sm">Total amount to pay: &#8360;{totalPrice}</p>
        </div>
      </div>

      {/* Payment Card */}
      <div className="px-5 mb-8">
        <div
          className="rounded-2xl p-6 relative overflow-hidden"
          style={{ backgroundColor: config.color }}
        >
          {/* Card Top */}
          <div className="flex items-center justify-between mb-8">
            <CreditCard className="w-8 h-8 text-white/80" />
            <span className="text-white/80 font-bold tracking-wider">{config.cardLabel}</span>
          </div>
          {/* Amount */}
          <div>
            <p className="text-white/70 text-sm mb-1">Amount</p>
            <p className="text-white text-3xl font-bold">&#8360;{totalPrice}</p>
          </div>
          {/* Decorative circles */}
          <div className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full bg-white/10" />
          <div className="absolute -right-4 -top-4 w-20 h-20 rounded-full bg-white/5" />
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="px-5 mb-4">
          <p className="text-red-400 text-sm text-center">{error}</p>
        </div>
      )}

      {/* Form Fields */}
      <div className="px-5 space-y-4">
        {methodId === 'bank_card' ? (
          <>
            {/* Card Number */}
            <div>
              <label className="text-gray-400 text-sm mb-2 block">Card Number</label>
              <input
                type="text"
                placeholder="XXXX XXXX XXXX XXXX"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').slice(0, 16))}
                className="w-full bg-[#16213e] rounded-xl px-4 py-4 text-white placeholder-gray-600 outline-none text-sm"
              />
            </div>
            {/* Expiry & CVV */}
            <div className="flex gap-3">
              <div className="flex-1">
                <label className="text-gray-400 text-sm mb-2 block">Expiry Date</label>
                <input
                  type="text"
                  placeholder="MM/YY"
                  value={expiry}
                  onChange={(e) => {
                    let val = e.target.value.replace(/\D/g, '').slice(0, 4);
                    if (val.length >= 2) val = val.slice(0, 2) + '/' + val.slice(2);
                    setExpiry(val);
                  }}
                  className="w-full bg-[#16213e] rounded-xl px-4 py-4 text-white placeholder-gray-600 outline-none text-sm"
                />
              </div>
              <div className="flex-1">
                <label className="text-gray-400 text-sm mb-2 block">CVV</label>
                <input
                  type="password"
                  placeholder="***"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
                  className="w-full bg-[#16213e] rounded-xl px-4 py-4 text-white placeholder-gray-600 outline-none text-sm"
                />
              </div>
            </div>
            {/* Cardholder Name */}
            <div>
              <label className="text-gray-400 text-sm mb-2 block">Cardholder Name</label>
              <input
                type="text"
                placeholder="Full Name"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                className="w-full bg-[#16213e] rounded-xl px-4 py-4 text-white placeholder-gray-600 outline-none text-sm"
              />
            </div>
          </>
        ) : (
          <>
            {/* Mobile Number */}
            <div>
              <label className="text-gray-400 text-sm mb-2 block">
                Mobile Number associated with {method.name}
              </label>
              <div className="flex bg-[#16213e] rounded-xl px-4 py-4 items-center gap-3">
                <span className="text-white font-medium">{PAKISTAN_CALLING_CODE}</span>
                <input
                  type="tel"
                  placeholder="XXXXXXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  className="bg-transparent text-white placeholder-gray-600 outline-none flex-1 text-sm"
                />
              </div>
            </div>
            {/* Info Text */}
            <p className="text-gray-500 text-sm text-center mt-4">
              You will receive a prompt on your mobile to confirm this payment.
            </p>
          </>
        )}
      </div>

      {/* Pay Button */}
      <div className="fixed bottom-0 left-0 right-0 p-5 bg-[#1a1a2e]/95 backdrop-blur z-50">
        <button
          onClick={handlePay}
          disabled={isProcessing}
          className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-700 text-white font-bold py-4 rounded-2xl transition-colors"
        >
          {isProcessing ? 'Processing...' : `Pay \u20B9${totalPrice}`}
        </button>
      </div>
    </div>
  );
}
