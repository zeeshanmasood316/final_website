// ============================================================
// APP ROUTER - CineFest
// ============================================================
// All page routes are defined here
// TO ADD A NEW PAGE:
//   1. Create the page component in src/pages/
//   2. Import it here
//   3. Add a <Route> element below
// ---------------------------------------------------------------

import { Routes, Route, Navigate } from 'react-router';
import { useAuth } from '@/hooks/useAuth';

// Page imports
import LanguageSelect from './pages/LanguageSelect';
import Login from './pages/Login';
import Home from './pages/Home';
import MovieDetail from './pages/MovieDetail';
import TheaterSelect from './pages/TheaterSelect';
import SeatSelect from './pages/SeatSelect';
import PaymentMethodSelect from './pages/PaymentMethod';
import PaymentProcess from './pages/PaymentProcess';
import Confirmation from './pages/Confirmation';
import Tickets from './pages/Tickets';
import Profile from './pages/Profile';

/** Protected route wrapper - redirects to login if not authenticated */
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isLoggedIn, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#1a1a2e] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

export default function App() {
  return (
    <Routes>
      {/* Public Routes */}
      {/* Language selection - first screen */}
      <Route path="/" element={<LanguageSelect />} />
      {/* Login/Signup page */}
      <Route path="/login" element={<Login />} />

      {/* Protected Routes - require login */}
      {/* Home page with movie listings */}
      <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
      {/* Movie detail page */}
      <Route path="/movie/:id" element={<ProtectedRoute><MovieDetail /></ProtectedRoute>} />
      {/* Theater selection page */}
      <Route path="/theaters" element={<ProtectedRoute><TheaterSelect /></ProtectedRoute>} />
      {/* Seat selection page */}
      <Route path="/seats" element={<ProtectedRoute><SeatSelect /></ProtectedRoute>} />
      {/* Payment method selection */}
      <Route path="/payment" element={<ProtectedRoute><PaymentMethodSelect /></ProtectedRoute>} />
      {/* Payment processing page */}
      <Route path="/payment/:methodId" element={<ProtectedRoute><PaymentProcess /></ProtectedRoute>} />
      {/* Booking confirmation */}
      <Route path="/confirmation" element={<ProtectedRoute><Confirmation /></ProtectedRoute>} />
      {/* My tickets page */}
      <Route path="/tickets" element={<ProtectedRoute><Tickets /></ProtectedRoute>} />
      {/* User profile */}
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

      {/* Fallback - redirect to home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
