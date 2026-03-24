import Header from '../components/Header';
import MediaList from '../components/MediaList';
import { trending_movies } from '../data/trending_movies';
import { top_shows } from '../data/top_shows';
import '../styles/Home.css';

export default function Media() {
  const allMedia = [...trending_movies, ...top_shows];

  return (
    <div className="home">
      <Header />
      <main className="home-content">
        <MediaList title="Media Catalog" items={allMedia} />
      </main>
    </div>
  );
}
