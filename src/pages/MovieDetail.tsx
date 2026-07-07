// ============================================================
// MOVIE DETAIL PAGE - CineFest
// ============================================================
// Shows movie info, cast, and booking button
// TO ADD MORE CAST: Edit the cast array in the movie data
// TO CHANGE MOVIE INFO: Edit src/data/appData.ts
// ---------------------------------------------------------------

import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, Share2, Star, Volume2 } from 'lucide-react';
import { movies } from '@/data/appData';
import { useBooking } from '@/hooks/useBooking';

export default function MovieDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { setMovie } = useBooking();

  // Find the movie by ID
  const movie = movies.find(m => m.id === id);

  // Movie not found
  if (!movie) {
    return (
      <div className="min-h-screen bg-[#1a1a2e] flex items-center justify-center">
        <p className="text-white">Movie not found</p>
      </div>
    );
  }

  /** Navigate to theater selection */
  const handleBookTickets = () => {
    setMovie(movie);
    navigate('/theaters');
  };

  return (
    <div className="min-h-screen bg-[#1a1a2e] pb-24">
      {/* Backdrop Image */}
      <div className="relative h-72">
        {/* PLACEHOLDER: Replace with actual backdrop image */}
        <img
          src={movie.backdropUrl}
          alt={movie.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
            (e.target as HTMLImageElement).parentElement!.style.background = 'linear-gradient(135deg, #e53935 0%, #1e88e5 100%)';
          }}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e] via-transparent to-black/50" />

        {/* Top Buttons */}
        <div className="absolute top-4 left-4 right-4 flex justify-between">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-black/50 flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <button className="w-10 h-10 rounded-full bg-black/50 flex items-center justify-center">
            <Share2 className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      {/* Movie Info */}
      <div className="px-5 -mt-4 relative z-10">
        <h1 className="text-3xl font-bold text-white mb-3">{movie.title}</h1>

        {/* Tags */}
        <div className="flex items-center gap-3 mb-6">
          <span className="bg-yellow-400/20 text-yellow-400 px-3 py-1 rounded-full text-sm flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400" />
            {movie.rating} Rating
          </span>
          <span className="bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-sm">
            {movie.duration}
          </span>
          <span className="bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-sm">
            {movie.genre}
          </span>
        </div>

        {/* Audio Info */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Volume2 className="w-5 h-5 text-cyan-400" />
            <span className="text-white font-semibold">Available in {movie.language}</span>
          </div>
        </div>

        {/* Cast */}
        <div className="mb-6">
          <h3 className="text-white font-semibold mb-3">Cast</h3>
          <div className="flex gap-4">
            {movie.cast.map((actor) => (
              <div key={actor.id} className="flex flex-col items-center">
                {/* PLACEHOLDER: Replace with actual actor photo */}
                <div className="w-16 h-16 rounded-full bg-[#16213e] overflow-hidden mb-2 flex items-center justify-center">
                  <img
                    src={actor.imageUrl}
                    alt={actor.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                  {/* Fallback avatar */}
                  <span className="text-gray-500 text-lg font-bold">
                    {actor.name[0]}
                  </span>
                </div>
                <span className="text-gray-400 text-xs">{actor.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Synopsis */}
        <div className="mb-6">
          <h3 className="text-white font-semibold mb-2">Synopsis</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            {movie.synopsis}
          </p>
        </div>
      </div>

      {/* Book Tickets Button */}
      <div className="fixed bottom-0 left-0 right-0 p-5 bg-[#1a1a2e]/95 backdrop-blur z-50">
        <button
          onClick={handleBookTickets}
          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-colors"
        >
          <TicketIcon />
          Book Tickets
        </button>
      </div>
    </div>
  );
}

/** Ticket icon component */
function TicketIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
    </svg>
  );
}
