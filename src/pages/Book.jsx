
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CARS, PL } from '../data';
import { SITE, waLink } from '../config';
import { H1, H2 } from '../components/ui';

export default function Book() {
  const [params] = useSearchParams();

  const [f, setF] = useState({
    name: '',
    p: '',
    dest: 'Not sure yet',
    date: '',
    car: 0
  });

  const [est, setEst] = useState(0);
  const [sent, setSent] = useState(false);
  const [min, setMin] = useState('');

  // Get today's date in local timezone
  useEffect(() => {
    const today = new Date();
    const localDate = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, '0'),
      String(today.getDate()).padStart(2, '0')
    ].join('-');

    setMin(localDate);

    const carParam = Number(params.get('car'));
    const selectedCar = Number.isInteger(carParam)
      ? Math.min(CARS.length - 1, Math.max(0, carParam))
      : 0;

    const dateParam = params.get('date') || '';

    setF((prev) => ({
      ...prev,
      car: selectedCar,
      dest: params.get('dest') || prev.dest,
      p: params.get('p') || '',
      date: dateParam
    }));

    setEst(Math.max(0, Number(params.get('est')) || 0));
    setSent(false);
  }, [params]);

  // Update form fields
  const set = (key) => (e) => {
    setF((prev) => ({
      ...prev,
      [key]: e.target.value
    }));
  };

  // Submit booking request
  const submit = (e) => {
    e.preventDefault();

    if (!f.name.trim() || !f.p.trim() || !f.date) {
      return;
    }

    if (f.date < min) {
      alert('Please select today or a future travel date.');
      return;
    }

    const selectedCar = CARS[f.car];

    if (!selectedCar) {
      alert('Please select a valid car.');
      return;
    }

    const message = [
      'Hello Sahi Safar, I would like to book a car.',
      '',
      `Name: ${f.name.trim()}`,
      `Pickup: ${f.p.trim()}`,
      `Destination: ${f.dest}`,
      `Travel Date: ${f.date}`,
      `Car: ${selectedCar.n}`,
      ...(est > 0 ? [`Estimated Fare: ₹${est.toLocaleString('en-IN')}`] : [])
    ].join('\n');

    const whatsappUrl = waLink(message);

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    setSent(true);
  };

  return (
    <>
      <section className="bn">
        <div className="wrap">
          <H1>Book a car with driver</H1>
          <p>
            Send your trip details and we confirm everything on WhatsApp.
          </p>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 50 }}>
        <div className="wrap bk">

          <div className="rv">
            <H2>
              We take it <span className="it">from here</span>
            </H2>

            <p className="lead">
              Fill the form and WhatsApp opens with your details ready.
              We reply with the fare, the car and your driver.
            </p>

            <div className="pol">
              <span style={{ fontSize: '1.4rem' }}>🚫</span>
              <span>
                Every Sahi Safar ride is alcohol-free.
                Your family travels safe.
              </span>
            </div>

            <p className="lead">
              Tell us where you start, where you are going and on which date.
              We reply with the fare, the car and your driver details,
              usually on WhatsApp. You can also call or email us if you prefer.
            </p>

            <ul className="ck" style={{ marginTop: 28 }}>
              <li>Fare quote before you confirm</li>
              <li>Car and driver details on WhatsApp</li>
              <li>Pickup from home, hotel or station</li>
            </ul>

            <div className="cbox">
              <a href={`tel:${SITE.phone}`}>
                <span className="i">📞</span>
                <span>
                  <small>Call us</small>
                  <b>{SITE.phoneText}</b>
                </span>
              </a>

              <a href={`mailto:${SITE.email}`}>
                <span className="i">✉️</span>
                <span>
                  <small>Email bookings</small>
                  <b>{SITE.email}</b>
                </span>
              </a>

              <div>
                <span className="i">🌐</span>
                <span>
                  <small>Website</small>
                  <b>sahisafar.in</b>
                </span>
              </div>
            </div>
          </div>

          <form className="calc card rv" onSubmit={submit}>

            <label className="full">
              Your name
              <input
                required
                autoComplete="name"
                placeholder="Full name"
                value={f.name}
                onChange={set('name')}
              />
            </label>

            <label>
              Pickup city or area
              <input
                required
                placeholder="e.g. Railway station"
                value={f.p}
                onChange={set('p')}
              />
            </label>

            <label>
              Going to
              <select
                value={f.dest}
                onChange={set('dest')}
              >
                <option>Not sure yet</option>
                {PL.map((p) => (
                  <option key={p.n} value={p.n}>
                    {p.n}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Travel date
              <input
                type="date"
                required
                min={min}
                value={f.date}
                onChange={set('date')}
              />
            </label>

            <label>
              Choose a car
              <select
                value={f.car}
                onChange={(e) =>
                  setF((prev) => ({
                    ...prev,
                    car: Number(e.target.value)
                  }))
                }
              >
                {CARS.map((c, i) => (
                  <option key={c.n} value={i}>
                    {c.n}
                  </option>
                ))}
              </select>
            </label>

            <button className="btn btn-g full" type="submit">
              Send booking request
            </button>

            <p className="note full">
              This opens WhatsApp with your details filled in.
            </p>

            {est > 0 && (
              <p className="note full">
                Fare estimate carried over: about ₹
                {est.toLocaleString('en-IN')}
              </p>
            )}

            {sent && (
              <p
                className="ok full"
                role="status"
                style={{ display: 'block' }}
              >
                Opening WhatsApp. Thank you!
              </p>
            )}

          </form>
        </div>
      </section>
    </>
  );
}
