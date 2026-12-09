import { useSearchParams } from 'react-router-dom';
import MovieCard from '../components/MovieCard.jsx';
import { movies, genres } from '../data/movies.js';

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeGenre = searchParams.get('genre') || '';

  const visibleMovies = activeGenre
    ? movies.filter((movie) => movie.genre === activeGenre)
    : movies;

  function handleSelectGenre(genreId) {
    setSearchParams(genreId ? { genre: genreId } : {});
  }

  return (
    <section className="page-shell">
      <div className="filter-row">
        {genres.map((genre) => (
          <button
            key={genre.id || 'all'}
            type="button"
            className={'filter-chip' + (genre.id === activeGenre ? ' active' : '')}
            onClick={() => handleSelectGenre(genre.id)}
          >
            {genre.label}
          </button>
        ))}
      </div>

      <div className="movie-grid">
        {visibleMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}
