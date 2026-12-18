import Hero from '../components/Hero';
import { CARS, PL, FT, ST, OC, MARQUEE } from '../data';
import { RATES, SITE, waLink } from '../config';
import { Chips, Counter, H2, Icon, TLink, useNav } from '../components/ui';

export default function Home() {
  const { go } = useNav();
  const dest = (n) => go(`/book/?dest=${encodeURIComponent(n)}`);
  return (
    <>
      <Hero />
      <div className="mq" aria-hidden="true"><div className="mqt">{[...MARQUEE, ...MARQUEE].map((t, i) => <span key={i}>{t}</span>)}</div></div>

      <section className="sec"><div className="wrap">
        <div className="hd2 rv"><div><H2>Our <span className="it">fleet</span></H2><p className="lead">Four well-kept cars, each with a professional driver and rates you can see upfront.</p></div><TLink to="/cars/" className="btn btn-o">View all cars</TLink></div>
        <div className="rail">
          {CARS.map((c, k) => (
            <article className="card cc rv" key={c.n} style={{ transitionDelay: `${k * 90}ms` }}>
              <div className="im"><img loading="lazy" src={c.i} width="900" height="527" alt={`${c.n} car rental with driver`} /></div>
              <div className="in">
                <h3>{c.n}</h3><div className="t">{c.t}</div>
                <div className="rt">From ₹{RATES[k]}<small>/km</small></div>
                <Chips items={c.c} style={{ marginBottom: 18 }} />
                <button className="btn btn-o" onClick={() => go(`/book/?car=${k}`)}>Book this car</button>
              </div>
            </article>
          ))}
        </div>
      </div></section>

      <section className="sec dk" id="sb" style={{ padding: 'clamp(70px,9vw,120px) 0', backgroundImage: 'linear-gradient(rgba(8,18,48,.8),rgba(8,18,48,.92)),url("/images/patratu-valley-road.webp")', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="wrap stats">
          <div><Counter n={4} /><small>Premium cars</small></div>
          <div><Counter n={6} /><small>Signature getaways</small></div>
          <div><Counter n={24} s="/7" /><small>Booking support</small></div>
          <div><Counter n={0} /><small>Alcohol, ever</small></div>
        </div>
      </section>

      <section className="sec"><div className="wrap">
        <div className="hd2 rv"><div><H2>Places worth <span className="it">the drive</span></H2><p className="lead">Hill temples, waterfalls and winding ghats. Tap a place and we plan the ride around it.</p></div><TLink to="/destinations/" className="btn btn-o">All destinations</TLink></div>
        <div className="bento">
          {PL.map((p, k) => (
            <div className="bt rv" key={p.n} style={{ transitionDelay: `${k * 70}ms` }} tabIndex={0} role="button" aria-label={`Plan a trip to ${p.n}`}
              onClick={() => dest(p.n)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); dest(p.n); } }}>
              <img loading="lazy" src={p.i} width="900" height="600" alt={`${p.n}: ${p.s}`} /><span className="go">→</span>
              <div><h3>{p.n}</h3><p>{p.s}</p></div>
            </div>
          ))}
        </div>
      </div></section>

      <section className="sec dk"><div className="wrap wg">
        <div className="wimg rv"><img src={CARS[2].i} width="900" height="527" loading="lazy" alt="Mahindra Scorpio SUV for car rental with driver" /><div className="fc"><b>24/7</b><small>Booking support</small></div></div>
        <div>
          <div className="rv"><H2>Why families choose <span className="it">Sahi Safar</span></H2><p className="lead">We built the service around one promise: you reach safely, comfortably and on time.</p></div>
          <div className="fl2">{FT.map((f) => <div className="fr rv" key={f[1]}><Icon k={f[0]} /><div><h3>{f[1]}</h3><p>{f[2]}</p></div></div>)}</div>
        </div>
      </div></section>

      <section className="sec"><div className="wrap">
        <div className="rv" style={{ textAlign: 'center', marginBottom: 56 }}><H2>Booking in <span className="it">four steps</span></H2></div>
        <div className="steps rv">{ST.map((s, i) => <div className="st" key={s[0]}><div className="n">{i + 1}</div><h3>{s[0]}</h3><p>{s[1]}</p></div>)}</div>
      </div></section>

      <section className="sec" style={{ paddingTop: 0 }}><div className="wrap">
        <div className="hd2 rv"><div><H2>A ride for <span className="it">every occasion</span></H2></div></div>
        <div className="g3">{OC.map((o) => <div className="card oc rv" key={o[0]}><h3>{o[0]}</h3><p>{o[1]}</p></div>)}</div>
      </div></section>

      <section className="sec dk"><div className="wrap pro">
        <div className="ring rv"><div><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M5.6 5.6l12.8 12.8" /></svg>No alcohol<br />ever</div></div>
        <div className="rv"><H2>Our one rule that <span className="it">never bends</span></H2>
          <p className="lead">No driver drinks on duty and no alcohol travels in our cars. It keeps your family, your friends and the road safe, and it is the reason the name says Sahi.</p>
          <div className="cta" style={{ opacity: 1, animation: 'none', marginTop: 26 }}><TLink to="/about/" className="btn btn-g">Read our promise</TLink></div></div>
      </div></section>

      <section className="sec"><div className="wrap">
        <div className="hd2 rv"><div><H2>Simple, <span className="it">honest rates</span></H2><p className="lead">Per-km pricing with a driver. You get the fare before you confirm.</p></div><TLink to="/pricing/" className="btn btn-o">Estimate my fare</TLink></div>
        <div className="pills rv">{CARS.map((c, k) => <div className="pl" key={c.n}><b>₹{RATES[k]}<small style={{ font: '500 .8rem var(--sans)' }}>/km</small></b><small>{c.n}</small></div>)}</div>
      </div></section>

      <section className="sec" style={{ paddingTop: 0 }}><div className="wrap"><div className="band rv">
        <H2>Ready for your Sahi Safar?</H2>
        <p className="lead">Send your trip details in a minute. We reply with the fare, car and driver on WhatsApp.</p>
        <div className="cta"><TLink to="/book/" className="btn btn-n">Book your ride</TLink>
          <a className="btn btn-o" target="_blank" rel="noopener" href={waLink('Hello Sahi Safar, I need a car.')}>Chat on WhatsApp</a>
          <a className="btn btn-o" href={`tel:${SITE.phone}`}>Call {SITE.phoneText}</a></div>
      </div></div></section>
    </>
  );
}
