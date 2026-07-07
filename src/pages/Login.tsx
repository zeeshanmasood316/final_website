// ============================================================
// LOGIN / SIGNUP PAGE - CineFest
// ============================================================
// Handles user login and registration
// Pakistani calling code: +92 (pre-filled)
// TO CHANGE CALLING CODE: Modify PAKISTAN_CALLING_CODE in src/data/appData.ts
// TO ADD SOCIAL LOGIN: Add more buttons in the social login section
// ---------------------------------------------------------------

import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Phone, Chrome } from 'lucide-react';
import { PAKISTAN_CALLING_CODE } from '@/data/appData';
import { useAuth } from '@/hooks/useAuth';
import { trpc } from '@/providers/trpc';

type AuthTab = 'login' | 'signup';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [tab, setTab] = useState<AuthTab>('login');
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // tRPC mutations
  const registerMutation = trpc.user.register.useMutation();

  /** Handle login submission */
  const handleLogin = async () => {
    setError('');
    if (phone.length < 10) {
      setError('Please enter a valid phone number');
      return;
    }

    setIsLoading(true);
    const fullPhone = `${PAKISTAN_CALLING_CODE}${phone}`;

    try {
      // Check if user exists by calling the API directly
      const response = await fetch(`/api/trpc/user.findByPhone?input=${encodeURIComponent(JSON.stringify({ phone: fullPhone }))}`);
      const json = await response.json();
      const existing = json.result?.data;

      if (existing) {
        // User found, log them in
        login(existing.phone, existing.name);
        navigate('/home');
      } else {
        setError('User not found. Please sign up first.');
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  /** Handle signup submission */
  const handleSignup = async () => {
    setError('');
    if (phone.length < 10) {
      setError('Please enter a valid phone number');
      return;
    }
    if (!name.trim()) {
      setError('Please enter your name');
      return;
    }

    setIsLoading(true);
    const fullPhone = `${PAKISTAN_CALLING_CODE}${phone}`;

    try {
      const result = await registerMutation.mutateAsync({
        phone: fullPhone,
        name: name.trim(),
      });

      if (result.success) {
        login(fullPhone, name.trim());
        navigate('/home');
      } else {
        setError(result.message);
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  /** Handle Google login (demo) */
  const handleGoogleLogin = () => {
    // TO DO: Add Google OAuth integration here
    // For demo, create a mock Google user
    login('+923001234567', 'Google User');
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-[#1a1a2e] flex flex-col items-center px-6 py-12">
      {/* Logo */}
      <h1 className="text-4xl font-bold text-yellow-400 mb-2">
        CineFest
      </h1>
      <p className="text-gray-400 mb-10">
        Your ticket to the best cinema.
      </p>

      {/* Auth Card */}
      <div className="w-full max-w-sm bg-[#16213e] rounded-3xl p-6">
        {/* Tab Switcher */}
        <div className="flex bg-[#0f3460] rounded-full p-1 mb-8">
          <button
            onClick={() => { setTab('login'); setError(''); }}
            className={`flex-1 py-3 rounded-full text-sm font-semibold transition-colors ${
              tab === 'login'
                ? 'bg-yellow-400 text-black'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Login
          </button>
          <button
            onClick={() => { setTab('signup'); setError(''); }}
            className={`flex-1 py-3 rounded-full text-sm font-semibold transition-colors ${
              tab === 'signup'
                ? 'bg-yellow-400 text-black'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Name Input (Sign Up only) */}
        {tab === 'signup' && (
          <div className="mb-4">
            <div className="bg-[#0f3460] rounded-xl px-4 py-3 flex items-center gap-3">
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-transparent text-white placeholder-gray-500 outline-none flex-1 text-sm"
              />
            </div>
          </div>
        )}

        {/* Phone Input */}
        <div className="mb-6">
          <div className="bg-[#0f3460] rounded-xl px-4 py-3 flex items-center gap-3">
            <Phone className="w-5 h-5 text-cyan-400 flex-shrink-0" />
            <span className="text-white text-sm font-medium">
              {PAKISTAN_CALLING_CODE}
            </span>
            <input
              type="tel"
              placeholder="XXXXXXXXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
              className="bg-transparent text-white placeholder-gray-500 outline-none flex-1 text-sm"
            />
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <p className="text-red-400 text-xs mb-4 text-center">{error}</p>
        )}

        {/* Submit Button */}
        <button
          onClick={tab === 'login' ? handleLogin : handleSignup}
          disabled={isLoading}
          className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-4 rounded-xl transition-colors disabled:opacity-50"
        >
          {isLoading ? 'Please wait...' : tab === 'login' ? 'Login' : 'Sign Up'}
        </button>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-gray-700" />
          <span className="text-gray-500 text-xs">OR</span>
          <div className="flex-1 h-px bg-gray-700" />
        </div>

        {/* Google Login */}
        <button
          onClick={handleGoogleLogin}
          className="w-full bg-white hover:bg-gray-100 text-black font-medium py-4 rounded-xl flex items-center justify-center gap-3 transition-colors"
        >
          <Chrome className="w-5 h-5 text-blue-500" />
          Continue with Google
        </button>
      </div>
    </div>
  );
}
