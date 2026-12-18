import { useEffect, useRef, useState } from 'react';
import { PL } from '../data';
import { TLink, useNav } from './ui';

export default function Hero() {
  const { go } = useNav();
  const hero = useRef(null), bg = useRef(null), glow = useRef(null);
  const [dots, setDots] = useState([]);
  const [min, setMin] = useState('');
  const [f, setF] = useState({ p: '', dest: 'Not sure yet', date: '' });

  useEffect(() => {
    setDots(Array.from({ length: 26 }, () => {
      const z = 2 + Math.random() * 4;
      return { left: Math.random() * 100 + '%', width: z, height: z, animationDuration: 8 + Math.random() * 10 + 's', animationDelay: -Math.random() * 14 + 's' };
    }));
    setMin(new Date().toISOString().slice(0, 10));
    const onScroll = () => { const y = scrollY; if (y < innerHeight * 1.2 && bg.current) bg.current.style.transform = `translateY(${y * 0.25}px)`; };
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  const onMove = (e) => {
    if (!matchMedia('(hover:hover) and (pointer:fine)').matches || !hero.current) return;
    const r = hero.current.getBoundingClientRect();
    glow.current.style.opacity = 1;
    glow.current.style.transform = `translate(${e.clientX - r.left}px,${e.clientY - r.top}px)`;
    bg.current.style.translate = `${-(e.clientX / innerWidth - 0.5) * 30}px ${-(e.clientY / innerHeight - 0.5) * 18}px`;
  };
  const submit = (e) => { e.preventDefault(); go('/book/?' + new URLSearchParams({ p: f.p, dest: f.dest, date: f.date })); };
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  return (
    <div className="hero" ref={hero} onPointerMove={onMove} onPointerLeave={() => { if (glow.current) glow.current.style.opacity = 0; }}>
      <div className="hbg" ref={bg}>
        <img src="/images/parasnath-hills-jharkhand.webp" width="1600" height="900" fetchpriority="high" alt="Parasnath hill temple above the forest in Jharkhand" />
      </div>
      <div className="pt">{dots.map((d, i) => <span key={i} style={d} />)}</div>
      <div className="wrap hc">
        <div className="seal"><img src="/images/sahi-safar-logo.webp" width="400" height="400" alt="Sahi Safar" /></div>
        <div className="bdg">🚫 Car rental with driver · 100% alcohol-free rides</div>
        <h1><span><i>Manzil aapki,</i></span><span><i>zimmedari humari.</i></span></h1>
        <p className="s">Premium car rental with driver for outstation trips, airport transfers, weddings and pilgrimages to Parasnath, Netarhat, Hundru Falls and more. Clean cars, trained drivers and clear per-km pricing.</p>
        <div className="cta"><TLink to="/book/" className="btn btn-g">Book your ride</TLink><TLink to="/cars/" className="btn btn-o">Explore the fleet</TLink></div>
      </div>
      <div className="wrap hq">
        <form className="qf" onSubmit={submit}>
          <label>Pickup city or area<input required placeholder="e.g. Railway station" value={f.p} onChange={set('p')} /></label>
          <label>Going to
            <select value={f.dest} onChange={set('dest')}>
              <option>Not sure yet</option>{PL.map((p) => <option key={p.n}>{p.n}</option>)}
            </select>
          </label>
          <label>Travel date<input type="date" required min={min} value={f.date} onChange={set('date')} /></label>
          <button className="btn btn-g" type="submit">Check and book</button>
        </form>
        <div className="trust"><span>Verified drivers</span><span>Door-to-door pickup</span><span>Fare quote first</span></div>
      </div>
      <div className="spinb">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <defs><path id="cp" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
          <text><textPath href="#cp" textLength="284" lengthAdjust="spacing">SAHI SAFAR • NO ALCOHOL • SAFE RIDES • </textPath></text>
        </svg>
        <img src="/images/sahi-safar-logo.webp" width="400" height="400" alt="" />
      </div>
      <div className="glow" ref={glow} />
    </div>
  );
}
