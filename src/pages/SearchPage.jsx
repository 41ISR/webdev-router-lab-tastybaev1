import { useSearchParams } from 'react-router-dom';
import MovieCard from '../components/MovieCard.jsx';
import { movies } from '../data/movies.js';

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = (searchParams.get('q') || '').trim();

  
  const results = query
    ? movies.filter(movie => (movie.title || movie.name).toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <section className="page-shell">
      <p className="page-sub">
        {query ? `Запрос из URL: "?q=${query}"` : 'Введите запрос в поиске сверху'}
      </p>
            <div className="movie-grid">
        {results.length > 0 ? (
          results.map(movie => <MovieCard key={movie.id} movie={movie} />)
        ) : (
          <div className="empty-note">{query ? 'Ничего не найдено' : 'Начните вводить название фильма'}</div>
        )}
      </div>

    </section>
  );
}
