
import { useState } from 'react';
import { CARS, TERMS } from '../data';
import { DA, MIN, NH, RATES } from '../config';
import { H1, H2, TLink, useCountTo } from '../components/ui';

const CAR_PER_DAY = 1000;
const EXTRA_PER_NIGHT = 500;

export default function Pricing() {
  const [car, setCar] = useState(0);
  const [km, setKm] = useState('300');
  const [days, setDays] = useState('1');

  const r = RATES[car];
  const k = Math.max(0, +km || 0);
  const d = Math.min(30, Math.max(1, +days || 1));

  const bill = Math.max(k, MIN * d);

  const carCharge = CAR_PER_DAY * d;
  const nightCharge = EXTRA_PER_NIGHT * (d - 1);

  const total =
    bill * r +
    DA * d +
    NH * (d - 1) +
    carCharge +
    nightCharge;

  const shown = useCountTo(total);

  return (
    <>
      <section className="bn">
        <div className="wrap">
          <H1>Car rental rates per km</H1>
          <p>
            Clear per-km rates for trips with a driver.
            We confirm your final fare before you travel.
          </p>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 50 }}>
        <div className="wrap">
          <div
            className="g3"
            style={{
              gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))'
            }}
          >
            {CARS.map((c, i) => (
              <div
                className={'card pc rv' + (i === 3 ? ' hot' : '')}
                key={c.n}
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                {i === 3 && (
                  <span className="tag">Best for families</span>
                )}

                <h3>{c.n}</h3>

                <div
                  style={{
                    color: 'var(--gt)',
                    fontWeight: 600,
                    fontSize: '.9rem'
                  }}
                >
                  {c.t}
                </div>

                <div className="amt">
                  ₹{RATES[i]}<small>/km</small>
                </div>

                <ul className="ck">
                  <li>Minimum {MIN} km per day</li>
                  <li>Car rental charge ₹{CAR_PER_DAY} per day</li>
                  <li>Driver allowance ₹{DA} per day</li>
                  <li>Night halt ₹{NH} per night</li>
                  <li>Additional night charge ₹{EXTRA_PER_NIGHT}</li>
                  <li>{c.seat}</li>
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec dk">
        <div className="wrap bk">
          <div className="rv">
            <H2>
              Estimate your <span className="it">fare</span>
            </H2>

            <p className="lead">
              Choose a car, enter the distance and days.
              The estimate updates as you type.
            </p>

            <div
              className="g3"
              style={{
                gridTemplateColumns: '1fr 1fr',
                marginTop: 30
              }}
            >
              <div className="card f" style={{ color: 'var(--ink)' }}>
                <h3>Included</h3>
                <ul className="ck" style={{ marginTop: 12 }}>
                  <li>Driver</li>
                  <li>Fuel</li>
                  <li>AC cabin</li>
                  <li>Door-to-door pickup</li>
                </ul>
              </div>

              <div className="card f" style={{ color: 'var(--ink)' }}>
                <h3>Charged extra</h3>
                <ul className="ck" style={{ marginTop: 12 }}>
                  <li>Toll and parking</li>
                  <li>State entry tax</li>
                  <li>Car rental ₹{CAR_PER_DAY} per day</li>
                  <li>Driver allowance ₹{DA} per day</li>
                  <li>Night halt ₹{NH} per night</li>
                  <li>Additional night ₹{EXTRA_PER_NIGHT}</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="calc card rv" style={{ color: 'var(--ink)' }}>
            <label className="full">
              Car
              <select
                value={car}
                onChange={(e) => setCar(+e.target.value)}
              >
                {CARS.map((c, i) => (
                  <option key={c.n} value={i}>
                    {c.n}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Total distance (km)
              <input
                type="number"
                min="1"
                inputMode="numeric"
                value={km}
                onChange={(e) => setKm(e.target.value)}
              />
            </label>

            <label>
              Number of days
              <input
                type="number"
                min="1"
                max="30"
                inputMode="numeric"
                value={days}
                onChange={(e) => setDays(e.target.value)}
              />
            </label>

            <div className="tot full">
              <small>Estimated fare</small>

              <b>₹{shown.toLocaleString('en-IN')}</b>

              <small>
                {bill} km × ₹{r}
                {' + '}car ₹{carCharge}
                {' + '}driver ₹{DA * d}
                {' + '}night halt ₹{NH * (d - 1)}
                {' + '}extra night ₹{nightCharge}
              </small>
            </div>

            <TLink
              to={`/book/?car=${car}&est=${total}`}
              className="btn btn-g full"
            >
              Book with this estimate
            </TLink>

            <p className="note full">
              Minimum {MIN} km per day is billed.
              Car rental charge ₹{CAR_PER_DAY} per day.
              Additional night charge ₹{EXTRA_PER_NIGHT} per night.
              Toll, parking and taxes are extra.
            </p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <div className="rv">
            <H2>
              Good to <span className="it">know</span>
            </H2>
          </div>

          <ul
            className="ck rv"
            style={{
              marginTop: 28,
              fontSize: '1.02rem',
              gap: 14
            }}
          >
            {TERMS.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
