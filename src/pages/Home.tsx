// ============================================================
// HOME PAGE - CineFest
// ============================================================
// Main screen with movie carousel, search, and bottom navigation
// TO ADD MORE MOVIES: Edit the movies array in src/data/appData.ts
// TO CHANGE LOCATION: Modify the location display below
// ---------------------------------------------------------------

import { useState, useRef } from 'react';
import { useNavigate } from 'react-router';
import { Search, MapPin, User, Home as HomeIcon, Ticket, Heart } from 'lucide-react';
import { movies } from '@/data/appData';
import { useBooking } from '@/hooks/useBooking';
export default function Home() {
  const navigate = useNavigate();
  const { setMovie } = useBooking();
  const [searchQuery, setSearchQuery] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  // Filter movies based on search
  const filteredMovies = movies.filter(m =>
    m.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  /** Navigate to movie detail */
  const handleMovieClick = (movie: typeof movies[0]) => {
    setMovie(movie);
    navigate(`/movie/${movie.id}`);
  };

  return (
    <div className="min-h-screen bg-[#1a1a2e] pb-20">
      {/* Header */}
      <div className="px-5 pt-6 pb-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-yellow-400">CineFest</h1>
          <div className="flex items-center gap-1 text-gray-400 text-sm mt-1">
            <MapPin className="w-4 h-4" />
            {/* TO CHANGE LOCATION: Edit this text */}
            <span>Karachi, PK</span>
          </div>
        </div>
        <button
          onClick={() => navigate('/profile')}
          className="w-10 h-10 rounded-full bg-[#16213e] flex items-center justify-center"
        >
          <User className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      {/* Search Bar */}
      <div className="px-5 mb-6">
        <div className="bg-[#16213e] rounded-xl px-4 py-3 flex items-center gap-3">
          <Search className="w-5 h-5 text-gray-500" />
          <input
            type="text"
            placeholder="Search movies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-white placeholder-gray-500 outline-none flex-1 text-sm"
          />
        </div>
      </div>

      {/* Now Showing Section */}
      <div className="px-5 mb-4">
        <div className="flex items-center gap-2">
          <span className="text-2xl">&#128293;</span>
          <h2 className="text-xl font-bold text-white">Now Showing</h2>
        </div>
      </div>

      {/* Movie Carousel */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto px-5 pb-4 scrollbar-hide"
        style={{ scrollbarWidth: 'none' }}
      >
        {filteredMovies.map((movie) => (
          <button
            key={movie.id}
            onClick={() => handleMovieClick(movie)}
            className="flex-shrink-0 w-40 text-left active:scale-95 transition-transform"
          >
            {/* Movie Poster */}
            <div className="w-40 h-56 rounded-2xl overflow-hidden bg-[#16213e] relative mb-3">
              {/* PLACEHOLDER: Replace with actual movie poster image */}
              <img
                src={movie.posterUrl}
                alt={movie.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  // Fallback gradient if image not found
                  (e.target as HTMLImageElement).style.display = 'none';
                  (e.target as HTMLImageElement).parentElement!.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
                }}
              />
              {/* Certification Badge */}
              <div className="absolute bottom-2 left-2 flex gap-1">
                <span className="bg-emerald-500 text-white text-xs px-2 py-0.5 rounded-md font-medium">
                  {movie.certification}
                </span>
                <span className="bg-gray-800/80 text-white text-xs px-2 py-0.5 rounded-md">
                  {movie.language}
                </span>
              </div>
            </div>

            {/* Movie Info */}
            <h3 className="text-white font-semibold text-sm truncate">{movie.title}</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-yellow-400 text-xs">&#9733; {movie.rating}</span>
              <span className="text-gray-500 text-xs">{movie.genre}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Coming Soon Banner */}
      <div className="px-5 mt-4">
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-5 relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-white/80 text-xs mb-1">Coming Soon</p>
            <h3 className="text-white font-bold text-lg">Exclusive Premieres</h3>
            <p className="text-white/70 text-xs mt-1">Book early & get 20% off!</p>
          </div>
          {/* Decorative circles */}
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full" />
          <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/5 rounded-full" />
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#16213e] border-t border-gray-800 px-6 py-3 flex items-center justify-around z-50">
        <button className="flex flex-col items-center gap-1">
          <HomeIcon className="w-6 h-6 text-yellow-400" />
          <span className="text-yellow-400 text-xs">Home</span>
        </button>
        <button
          onClick={() => navigate('/tickets')}
          className="flex flex-col items-center gap-1"
        >
          <Ticket className="w-6 h-6 text-gray-500" />
          <span className="text-gray-500 text-xs">Tickets</span>
        </button>
        <button className="flex flex-col items-center gap-1">
          <Heart className="w-6 h-6 text-gray-500" />
          <span className="text-gray-500 text-xs">Favorites</span>
        </button>
      </div>
    </div>
  );
}
