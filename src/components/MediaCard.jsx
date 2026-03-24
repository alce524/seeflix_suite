import '../styles/MediaCard.css';

export default function MediaCard({ title, cover, rating, type }) {
  const label = type === 'tvshow' ? 'Série' : 'Film';
  return (
    <div className={`media-card media-card-${type}`}>
      <div className="media-image">
        <img src={cover} alt={title} />
      </div>
      <div className="media-info">
        <h3 className="media-title">{title}</h3>
        <p className="media-type">{label}</p>
        <p className="media-rating">⭐ {rating}</p>
      </div>
    </div>
  );
}
