import { Link } from 'react-router-dom';

export default function MovieCard({ movie }) {
  return (
    <Link to={`/movies/${movie.id}`} className="movie-card">
      <div className="poster" style={{ background: movie.color }}>
        {movie.poster && (
          <img
            src={movie.poster}
            alt={movie.title}
            className="poster-img"
            loading="lazy"
          />
        )}
      </div>

      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.genreLabel} · {movie.year}</p>
        <div className="rating">
          <span>★</span> {movie.rating}
        </div>
      </div>
    </Link>
  );
}
