import MediaCard from './MediaCard';
import '../styles/MediaList.css';

export default function MediaList({ title, items }) {
  return (
    <section className="media-list-section">
      <h2 className="media-list-title">{title}</h2>
      <div className="media-list">
        {items.map((item) => (
          <MediaCard 
            key={item.id}
            title={item.title}
            cover={item.cover}
            rating={item.rating}
            type={item.type}
          />
        ))}
      </div>
    </section>
  );
}
