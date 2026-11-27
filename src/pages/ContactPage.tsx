import { useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, Check, Clock3, Mail, MapPin, Phone } from 'lucide-react';
import { restaurant } from '../data/restaurant';
import { asset } from '../utils/asset';

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const submitMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(restaurant.address)}`;

  return (
    <div className="page contact-page">
      <section
        className="page-hero page-hero--contact"
        style={{ backgroundImage: `linear-gradient(90deg, rgba(246, 241, 232, 0.96), rgba(246, 241, 232, 0.78)), url("${asset('images/interior.jpg')}")` }}
      >
        <div className="container">
          <p className="eyebrow">Come say hello</p>
          <h1>Good conversations<br /><em>start here.</em></h1>
          <p>Questions, celebrations, or a table for tonight. We would love to hear from you.</p>
        </div>
      </section>

      <section className="section container contact-grid">
        <div className="contact-info">
          <p className="eyebrow">Find us</p>
          <h2>In the heart<br />of <em>Cairo.</em></h2>
          <div className="contact-card">
            <span><MapPin size={21} /></span>
            <div><h3>Visit</h3><p>{restaurant.address}</p><a href={directionsUrl} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={15} /></a></div>
          </div>
          <div className="contact-card">
            <span><Clock3 size={21} /></span>
            <div><h3>Opening hours</h3><p>{restaurant.hours}</p><p className="muted">Kitchen closes at 11:30 PM</p></div>
          </div>
          <div className="contact-card">
            <span><Phone size={21} /></span>
            <div><h3>Call us</h3><a href={`tel:${restaurant.phone.replace(/\s/g, '')}`}>{restaurant.phone}</a></div>
          </div>
          <div className="contact-card">
            <span><Mail size={21} /></span>
            <div><h3>Email</h3><a href={`mailto:${restaurant.email}`}>{restaurant.email}</a></div>
          </div>
        </div>

        <div className="contact-form-wrap">
          {sent ? (
            <div className="contact-success">
              <span className="order-success__icon"><Check size={30} /></span>
              <h2>Message received.</h2>
              <p>Thanks for reaching out. This demo form does not send email yet, but the experience is ready to connect.</p>
              <button className="btn btn--dark" type="button" onClick={() => setSent(false)}>Send another message <ArrowRight size={17} /></button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={submitMessage}>
              <p className="eyebrow">Send a message</p>
              <h2>What’s on your mind?</h2>
              <div className="form-row">
                <label>Your name<input name="name" autoComplete="name" required placeholder="Full name" /></label>
                <label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
              </div>
              <label>Subject
                <select name="subject" defaultValue="General question">
                  <option>General question</option>
                  <option>Private event</option>
                  <option>Large group</option>
                  <option>Feedback</option>
                </select>
              </label>
              <label>Message<textarea name="message" rows={5} required placeholder="Tell us a little more..." /></label>
              <button className="btn btn--primary" type="submit">Send message <ArrowRight size={17} /></button>
              <p className="form-note">Demo contact form · No message is transmitted.</p>
            </form>
          )}
        </div>
      </section>

      <section className="location-banner">
        <img src={asset('images/interior.jpg')} alt="Savor restaurant exterior atmosphere" loading="lazy" />
        <div className="location-banner__content">
          <p className="eyebrow eyebrow--light">Make an evening of it</p>
          <h2>Meet us by<br /><em>the Nile.</em></h2>
          <a className="btn btn--cream" href={directionsUrl} target="_blank" rel="noreferrer">Open in Maps <ArrowUpRight size={18} /></a>
        </div>
      </section>
    </div>
  );
}
