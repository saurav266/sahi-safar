import { useEffect } from 'react';
import { CARS, PL, TIPS } from '../data';
import { Chips, H1, H2, useNav } from '../components/ui';

export default function Places() {
  const { go } = useNav();
  // gentle parallax on destination photos
  useEffect(() => {
    let tk = false;
    const par = () => {
      tk = false;
      document.querySelectorAll('.rim').forEach((r) => {
        const b = r.getBoundingClientRect();
        if (b.bottom < 0 || b.top > innerHeight) return;
        r.firstElementChild.style.translate = `0 ${((b.top + b.height / 2 - innerHeight / 2) / innerHeight) * -9}%`;
      });
    };
    const onScroll = () => { if (!tk) { tk = true; requestAnimationFrame(par); } };
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);
  return (
    <>
      <section className="bn"><div className="wrap"><H1>Tour destinations by car</H1><p>Six favourite getaways, with the best season and the car we suggest for each.</p></div></section>
      <section className="sec" style={{ paddingTop: 50 }}><div className="wrap">
        {PL.map((p) => (
          <div className="row" key={p.n}>
            <div className="rim rvi"><img loading="lazy" src={p.i} width="900" height="600" alt={`${p.n}: ${p.s}`} /></div>
            <div className="rv">
              <h3>{p.n}</h3><div className="sub">{p.s}</div><p>{p.d}</p>
              <Chips items={p.h} style={{ marginTop: 14 }} />
              <div className="meta"><span><b>Best time:</b> {p.b}</span><span><b>Suggested car:</b> {CARS[p.car].n}</span></div>
              <button className="btn btn-g" onClick={() => go(`/book/?dest=${encodeURIComponent(p.n)}`)}>Plan this trip</button>
            </div>
          </div>
        ))}
      </div></section>
      <section className="sec dk"><div className="wrap">
        <div className="rv" style={{ marginBottom: 40 }}><H2>Travel <span className="it">tips</span></H2></div>
        <div className="g3">{TIPS.map((t) => <div className="card f rv" style={{ color: 'var(--ink)' }} key={t[0]}><h3>{t[0]}</h3><p>{t[1]}</p></div>)}</div>
      </div></section>
    </>
  );
}
