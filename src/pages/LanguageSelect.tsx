// ============================================================
// LANGUAGE SELECTION PAGE - CineFest
// ============================================================
// First screen users see - choose their preferred language
// TO ADD MORE LANGUAGES: Edit the languages array in src/data/appData.ts
// TO CHANGE COLORS: Modify the color property in the languages array
// ---------------------------------------------------------------

import { useNavigate } from 'react-router';
import { Volume2 } from 'lucide-react';
import { languages } from '@/data/appData';

export default function LanguageSelect() {
  const navigate = useNavigate();

  /** Handle language selection */
  const handleSelect = (langId: string) => {
    // Save selected language
    localStorage.setItem('cinefest_language', langId);
    // Navigate to login page
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#1a1a2e] flex flex-col items-center px-6 py-12">
      {/* Speaker Icon */}
      <div className="mb-8">
        <Volume2 className="w-16 h-16 text-yellow-400" />
      </div>

      {/* Title */}
      <h1 className="text-3xl font-bold text-white mb-2">
        Choose Language
      </h1>
      <p className="text-gray-400 mb-10">
        Select your preferred language
      </p>

      {/* Language Grid */}
      <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
        {languages.map((lang) => (
          <button
            key={lang.id}
            onClick={() => handleSelect(lang.id)}
            className="rounded-2xl p-6 flex flex-col items-center gap-3 transition-transform active:scale-95 hover:brightness-110"
            style={{ backgroundColor: lang.color }}
          >
            {/* Native Language Name */}
            <span className="text-white text-2xl font-bold">
              {lang.nativeName}
            </span>
            {/* English Name */}
            <span className="text-white/80 text-sm">
              {lang.name}
            </span>
            {/* Speaker Icon */}
            <div className="w-10 h-10 rounded-full bg-black/20 flex items-center justify-center mt-1">
              <Volume2 className="w-5 h-5 text-white" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
