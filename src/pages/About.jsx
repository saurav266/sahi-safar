import { FQ, FT } from '../data';
import { H1, H2, Icon } from '../components/ui';

export default function About() {
  return (
    <>
      <section className="bn"><div className="wrap"><H1>About Sahi Safar</H1><p>A travel service built on trust, comfort and punctuality.</p></div></section>
      <section className="sec" style={{ paddingTop: 50 }}><div className="wrap wg" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div className="rv"><H2>A journey should be as good as <span className="it">the destination</span></H2></div>
        <div className="rv">
          <p className="lead" style={{ marginTop: 0, maxWidth: 'none' }}>Sahi Safar began with a simple belief: hiring a car should feel safe, clear and respectful. Our name says it: a sahi safar is a right journey.</p>
          <p className="lead" style={{ maxWidth: 'none' }}>We serve families, pilgrims, couples, wedding parties and business travellers. Every ride has a trained driver, a clean car and a fare you agree to before you start. And every ride is alcohol-free, without exception.</p>
        </div>
      </div></section>
      <section className="sec dk"><div className="wrap">
        <div className="rv" style={{ marginBottom: 36 }}><H2>What we <span className="it">promise</span></H2></div>
        <div className="g3">{FT.map((f) => <div className="card f rv" style={{ color: 'var(--ink)' }} key={f[1]}><Icon k={f[0]} /><h3>{f[1]}</h3><p>{f[2]}</p></div>)}</div>
      </div></section>
      <section className="sec"><div className="wrap" style={{ maxWidth: 860 }}>
        <div className="rv"><H2>Questions, <span className="it">answered</span></H2></div>
        <div style={{ marginTop: 30 }}>{FQ.map((q) => <details className="rv" key={q[0]}><summary>{q[0]}</summary><p>{q[1]}</p></details>)}</div>
      </div></section>
    </>
  );
}
