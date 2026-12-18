import { useEffect, useState } from 'react';
import { CARS } from '../data';
import { RATES } from '../config';
import { Chips, useNav } from './ui';

export default function Showroom() {
  const { go } = useNav();
  const [cur, setCur] = useState(0);
  const c = CARS[cur];
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const t = setTimeout(() => setCur((cur + 1) % CARS.length), 6000);
    return () => clearTimeout(t);
  }, [cur]);
  return (
    <div>
      <div className="show">
        <div className="stage">
          {CARS.map((x, k) => <img key={x.n} className={k === cur ? 'on' : ''} src={x.i} width="900" height="527" alt={`${x.n} car rental with driver`} />)}
          <i className="pgs go" key={cur} />
        </div>
        <div className="inf" key={'i' + cur}>
          <h3>{c.n}</h3>
          <div className="t">{c.t}</div>
          <div className="rt">From ₹{RATES[cur]}<small>/km</small></div>
          <Chips items={c.c} style={{ marginBottom: 16 }} />
          <p className="lead" style={{ margin: '0 0 22px' }}>{c.d}</p>
          <button className="btn btn-g" onClick={() => go(`/book/?car=${cur}`)}>Book this car</button>
        </div>
      </div>
      <div className="thumbs">
        {CARS.map((x, k) => (
          <button key={x.n} data-k={k} className={k === cur ? 'on' : ''} onClick={() => setCur(k)}>
            <img src={x.i} width="900" height="527" alt="" loading="lazy" /><span>{x.n}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
