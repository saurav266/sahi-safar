import { TLink } from '../components/ui';

export default function NotFound() {
  return (
    <section className="nf"><div className="wrap">
      <h1 style={{ fontSize: 'clamp(3rem,9vw,6rem)' }}>Wrong turn.</h1>
      <p className="lead" style={{ margin: '14px auto 28px' }}>We could not find that page. Let us get you back on the road.</p>
      <TLink to="/" className="btn btn-g">Back to home</TLink>
    </div></section>
  );
}
