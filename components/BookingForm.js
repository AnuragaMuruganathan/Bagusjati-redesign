'use client';

import { useRef, useState } from 'react';

export default function BookingForm() {
  const [error, setError] = useState('');
  const checkout = useRef(null);

  function prepareEmail(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const checkin = String(data.get('checkin'));
    const checkoutDate = String(data.get('checkout'));

    if (checkoutDate <= checkin) {
      setError('Choose a departure date after your arrival date.');
      checkout.current?.focus();
      return;
    }

    setError('');
    const subject = `Stay request: ${checkin} to ${checkoutDate}`;
    const body = [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Arrival: ${checkin}`,
      `Departure: ${checkoutDate}`,
      `Adults: ${data.get('adults')}`,
      `Children: ${data.get('children')}`,
      `Notes: ${data.get('notes') || 'None'}`,
    ].join('\n');

    window.location.href = `mailto:reservation@bagusjati.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="booking-form" onSubmit={prepareEmail}>
      <div className="field">
        <label htmlFor="booking-name">Name</label>
        <input id="booking-name" name="name" type="text" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="booking-email">Email</label>
        <input id="booking-email" name="email" type="email" autoComplete="email" spellCheck="false" required />
      </div>
      <div className="field">
        <label htmlFor="booking-checkin">Arrival</label>
        <input id="booking-checkin" name="checkin" type="date" required />
      </div>
      <div className="field">
        <label htmlFor="booking-checkout">Departure</label>
        <input id="booking-checkout" name="checkout" type="date" required ref={checkout} aria-describedby={error ? 'booking-date-error' : undefined} />
      </div>
      <div className="field">
        <label htmlFor="booking-adults">Adults</label>
        <select id="booking-adults" name="adults" defaultValue="2">
          {[1, 2, 3, 4, 5, 6].map((value) => <option key={value} value={value}>{value}</option>)}
        </select>
      </div>
      <div className="field">
        <label htmlFor="booking-children">Children</label>
        <select id="booking-children" name="children" defaultValue="0">
          {[0, 1, 2, 3, 4].map((value) => <option key={value} value={value}>{value}</option>)}
        </select>
      </div>
      <div className="field field-notes">
        <label htmlFor="booking-notes">Villa or retreat preference</label>
        <textarea id="booking-notes" name="notes" rows="2" />
      </div>
      {error && <p className="form-error" id="booking-date-error" role="alert">{error}</p>}
      <div className="booking-submit">
        <button className="button button-dark" type="submit">Prepare reservation email</button>
        <p>This opens your email app with the stay details. The reservations team will confirm availability.</p>
      </div>
    </form>
  );
}
