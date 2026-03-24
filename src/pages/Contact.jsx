import Header from '../components/Header';
import ContactForm from '../components/ContactForm';
import '../styles/Contact.css';

export default function Contact() {
  return (
    <div className="contact-page">
      <Header />
      <main className="contact-content">
        <ContactForm />
      </main>
    </div>
  );
}
