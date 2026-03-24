import '../styles/Contact.css';

export default function ContactForm() {
  return (
    <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
      <h2>Contactez-nous</h2>
      <label htmlFor="name">Nom</label>
      <input id="name" name="name" type="text" placeholder="Votre nom" required />

      <label htmlFor="email">Email</label>
      <input id="email" name="email" type="email" placeholder="votre@email.com" required />

      <label htmlFor="message">Message</label>
      <textarea id="message" name="message" rows="5" placeholder="Votre message" required />

      <button type="submit" className="btn-submit">Envoyer</button>
    </form>
  );
}
