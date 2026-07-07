// ============================================================
// PAYMENT METHOD PAGE - CineFest
// ============================================================
// Choose from available payment methods
// TO ADD MORE METHODS: Edit paymentMethods array in src/data/appData.ts
// ---------------------------------------------------------------

import { useNavigate } from 'react-router';
import { ArrowLeft, ChevronRight, CreditCard, Wallet, Banknote, Smartphone } from 'lucide-react';
import { paymentMethods } from '@/data/appData';
import { useBooking } from '@/hooks/useBooking';

export default function PaymentMethodSelect() {
  const navigate = useNavigate();
  const { setPaymentMethod, getTotalPrice } = useBooking();
  const totalPrice = getTotalPrice();

  /** Get icon component for payment method */
  const getIcon = (iconName: string) => {
    const props = { className: 'w-6 h-6 text-white' };
    switch (iconName) {
      case 'CreditCard': return <CreditCard {...props} />;
      case 'Wallet': return <Wallet {...props} />;
      case 'Banknote': return <Banknote {...props} />;
      case 'Smartphone': return <Smartphone {...props} />;
      default: return <CreditCard {...props} />;
    }
  };

  /** Handle payment method selection */
  const handleSelect = (methodId: string) => {
    setPaymentMethod(methodId);
    navigate(`/payment/${methodId}`);
  };

  return (
    <div className="min-h-screen bg-[#1a1a2e]">
      {/* Header */}
      <div className="px-5 pt-6 pb-4 flex items-center gap-4">
        <button
          onClick={() => navigate(-1)}
          className="w-10 h-10 rounded-full bg-[#16213e] flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <div>
          <h1 className="text-xl font-bold text-yellow-400">Payment Method</h1>
          <p className="text-gray-400 text-sm">Total: &#8360;{totalPrice}</p>
        </div>
      </div>

      {/* Subtitle */}
      <div className="px-5 mb-6">
        <h2 className="text-white font-semibold text-lg">Choose how you want to pay</h2>
      </div>

      {/* Payment Methods List */}
      <div className="px-5 space-y-3">
        {paymentMethods.map((method) => (
          <button
            key={method.id}
            onClick={() => handleSelect(method.id)}
            className="w-full bg-[#16213e] hover:bg-[#1e2a4a] rounded-2xl p-4 flex items-center gap-4 transition-colors text-left"
          >
            {/* Method Icon */}
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: method.color }}
            >
              {getIcon(method.icon)}
            </div>

            {/* Method Info */}
            <div className="flex-1">
              <h3 className="text-white font-semibold">{method.name}</h3>
              <p className="text-gray-400 text-sm">{method.description}</p>
            </div>

            {/* Arrow */}
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        ))}
      </div>
    </div>
  );
}
