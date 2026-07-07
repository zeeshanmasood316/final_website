// ============================================================
// PROFILE PAGE - CineFest
// ============================================================
// User profile and settings
// TO ADD MORE OPTIONS: Add more menu items below
// ---------------------------------------------------------------

import { useNavigate } from 'react-router';
import { ArrowLeft, User, Phone, LogOut, Ticket, HelpCircle } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

export default function Profile() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  /** Handle logout */
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#1a1a2e] pb-6">
      {/* Header */}
      <div className="px-5 pt-6 pb-4 flex items-center gap-4">
        <button
          onClick={() => navigate('/home')}
          className="w-10 h-10 rounded-full bg-[#16213e] flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-xl font-bold text-yellow-400">Profile</h1>
      </div>

      {/* User Info Card */}
      <div className="px-5 mb-6">
        <div className="bg-[#16213e] rounded-2xl p-6 flex items-center gap-4">
          {/* Avatar */}
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
            <span className="text-black text-2xl font-bold">
              {(user?.name || 'U')[0].toUpperCase()}
            </span>
          </div>
          {/* Info */}
          <div>
            <h2 className="text-white font-bold text-lg">{user?.name || 'Guest'}</h2>
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <Phone className="w-4 h-4" />
              <span>{user?.phone || 'Not logged in'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="px-5 space-y-2">
        {/* My Tickets */}
        <button
          onClick={() => navigate('/tickets')}
          className="w-full bg-[#16213e] rounded-xl px-5 py-4 flex items-center gap-4 text-left hover:bg-[#1e2a4a] transition-colors"
        >
          <Ticket className="w-5 h-5 text-yellow-400" />
          <span className="text-white flex-1">My Tickets</span>
          <span className="text-gray-600">&rsaquo;</span>
        </button>

        {/* Help */}
        <button className="w-full bg-[#16213e] rounded-xl px-5 py-4 flex items-center gap-4 text-left hover:bg-[#1e2a4a] transition-colors">
          <HelpCircle className="w-5 h-5 text-blue-400" />
          <span className="text-white flex-1">Help & Support</span>
          <span className="text-gray-600">&rsaquo;</span>
        </button>

        {/* Account */}
        <button className="w-full bg-[#16213e] rounded-xl px-5 py-4 flex items-center gap-4 text-left hover:bg-[#1e2a4a] transition-colors">
          <User className="w-5 h-5 text-emerald-400" />
          <span className="text-white flex-1">Account Settings</span>
          <span className="text-gray-600">&rsaquo;</span>
        </button>
      </div>

      {/* Logout Button */}
      {user && (
        <div className="px-5 mt-8">
          <button
            onClick={handleLogout}
            className="w-full border border-red-500/50 text-red-400 font-semibold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-red-500/10 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      )}
    </div>
  );
}
