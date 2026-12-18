import Showroom from '../components/Showroom';
import { CARS, PICK } from '../data';
import { RATES } from '../config';
import { H1, H2 } from '../components/ui';

const ROWS = [['Seats', (c) => c.seat], ['Best for', (c) => c.use], ['Hill roads', (c) => c.hill], ['Rate per km', (c, k) => '₹' + RATES[k]]];

export default function Cars() {
  return (
    <>
      <section className="bn"><div className="wrap"><H1>Car rental fleet with driver</H1><p>Choose by group size and the kind of road ahead. Every car comes with a professional driver.</p></div></section>
      <section className="sec" style={{ paddingTop: 40 }}><div className="wrap"><Showroom /></div></section>
      <section className="sec" style={{ paddingTop: 0 }}><div className="wrap" style={{ maxWidth: 860 }}><div className="rv">
        <H2>Car rental with a <span className="it">professional driver</span></H2>
        <p className="lead" style={{ maxWidth: 'none' }}>Every Sahi Safar car comes with a trained driver, a clean AC cabin and a fare quote before you confirm. Choose the Baleno or Dzire for city rides, airport transfers and small families. Choose the Scorpio for hill roads, ghats and bigger groups, and the Innova Crysta for long, comfortable family journeys.</p>
        <p className="lead" style={{ maxWidth: 'none' }}>Rates are charged per km with a minimum of 250 km per day on outstation trips. See the pricing page for what is included and what is charged extra, and use the fare estimator to plan your budget.</p>
      </div></div></section>
      <section className="sec" style={{ paddingTop: 0 }}><div className="wrap">
        <div className="rv" style={{ marginBottom: 34 }}><H2>Compare <span className="it">at a glance</span></H2></div>
        <div className="tw rv card"><table>
          <tbody>
            <tr><th /> {CARS.map((c) => <th key={c.n}>{c.n}</th>)}</tr>
            {ROWS.map(([label, fn]) => <tr key={label}><td>{label}</td>{CARS.map((c, k) => <td key={c.n}>{fn(c, k)}</td>)}</tr>)}
          </tbody>
        </table></div>
      </div></section>
      <section className="sec dk"><div className="wrap">
        <div className="rv" style={{ marginBottom: 40 }}><H2>Which car is <span className="it">right for you?</span></H2></div>
        <div className="g3">{PICK.map((t) => <div className="card f rv" style={{ color: 'var(--ink)' }} key={t[0]}><h3>{t[0]}</h3><p>{t[1]}</p></div>)}</div>
      </div></section>
    </>
  );
}
