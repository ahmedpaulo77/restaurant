import { useState, type FormEvent } from 'react';
import { ArrowRight, CalendarDays, Check, Clock3, Users } from 'lucide-react';
import { restaurant } from '../data/restaurant';
import { asset } from '../utils/asset';

const timeSlots = ['12:00 PM', '1:30 PM', '3:00 PM', '5:30 PM', '7:00 PM', '8:30 PM', '10:00 PM'];

interface Confirmation {
  name: string;
  date: string;
  time: string;
  guests: string;
  reference: string;
}

export default function ReservationPage() {
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const [today] = useState(() => new Date().toISOString().split('T')[0]);

  const submitReservation = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const result: Confirmation = {
      name: String(data.get('name')),
      date: String(data.get('date')),
      time: String(data.get('time')),
      guests: String(data.get('guests')),
      reference: `RSV-${Date.now().toString().slice(-5)}`,
    };
    localStorage.setItem('savor-last-reservation', JSON.stringify(result));
    setConfirmation(result);
  };

  return (
    <div className="page reservation-page">
      <section className="reservation-layout">
        <div className="reservation-layout__visual">
          <img src={asset('images/interior.jpg')} alt="A welcoming table at Savor" />
          <div className="reservation-layout__quote">
            <p>“There is always room<br />for one more story.”</p>
            <span>SAVOR · CAIRO</span>
          </div>
        </div>
        <div className="reservation-layout__content">
          {confirmation ? (
            <div className="reservation-success">
              <span className="order-success__icon"><Check size={30} /></span>
              <p className="eyebrow">You’re on the list</p>
              <h1>See you soon,<br /><em>{confirmation.name.split(' ')[0]}.</em></h1>
              <p>Your demo reservation has been saved on this device.</p>
              <div className="reservation-success__details">
                <div><CalendarDays size={18} /><span>{confirmation.date}</span></div>
                <div><Clock3 size={18} /><span>{confirmation.time}</span></div>
                <div><Users size={18} /><span>{confirmation.guests} guests</span></div>
              </div>
              <p className="reservation-reference">Reference <strong>{confirmation.reference}</strong></p>
              <p className="muted">Connect a booking service before launch to receive real reservations.</p>
              <button className="btn btn--dark" type="button" onClick={() => setConfirmation(null)}>Make another reservation <ArrowRight size={17} /></button>
            </div>
          ) : (
            <>
              <p className="eyebrow">Reservations</p>
              <h1>Your table<br /><em>is waiting.</em></h1>
              <p className="reservation-intro">Pick a time, bring your people, and leave the rest to us.</p>
              <form className="reservation-form" onSubmit={submitReservation}>
                <div className="form-row">
                  <label>Date<input type="date" name="date" min={today} required /></label>
                  <label>Guests
                    <select name="guests" defaultValue="2" required>
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((number) => <option key={number} value={number}>{number} {number === 1 ? 'guest' : 'guests'}</option>)}
                    </select>
                  </label>
                </div>
                <fieldset>
                  <legend>Preferred time</legend>
                  <div className="time-slots">
                    {timeSlots.map((time) => (
                      <label key={time}><input type="radio" name="time" value={time} required defaultChecked={time === '7:00 PM'} /><span>{time}</span></label>
                    ))}
                  </div>
                </fieldset>
                <div className="form-row">
                  <label>Full name<input name="name" autoComplete="name" required placeholder="Your name" /></label>
                  <label>Phone number<input name="phone" autoComplete="tel" inputMode="tel" required placeholder="01x xxx xxxx" /></label>
                </div>
                <label>Email <span>(optional)</span><input type="email" name="email" autoComplete="email" placeholder="you@example.com" /></label>
                <label>Anything we should know? <span>(optional)</span><textarea name="notes" rows={3} placeholder="Celebration, accessibility, or dietary needs" /></label>
                <button className="btn btn--primary btn--full" type="submit">Confirm reservation <ArrowRight size={18} /></button>
                <p className="form-note">Demo booking flow · For groups of 9+, please call {restaurant.phone}.</p>
              </form>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
