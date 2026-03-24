import Header from '../components/Header';
import '../styles/About.css';

export default function About() {
  return (
    <div className="about-page">
      <Header />
      <main className="about-content">
        <section className="about-hero">
          <h1>Bienvenue sur Seeflix</h1>
          <p>
            Seeflix est votre plateforme de découverte de films et séries, conçue pour
            inspirer et divertir. Nous rassemblons les titres cultes et les nouveautés
            pour vous offrir un voyage cinématographique unique.
          </p>
        </section>

        <section className="about-mission">
          <h2>Notre mission</h2>
          <p>
            Rendre la navigation simple et l’expérience immersive en proposant un contenu
            riche et constamment renouvelé. Notre vision est de connecter chaque utilisateur
            à ses prochaines histoires préférées.
          </p>
        </section>
      </main>
    </div>
  );
}
