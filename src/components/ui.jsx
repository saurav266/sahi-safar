import { Fragment, cloneElement, createContext, isValidElement, useContext, useEffect, useRef, useState } from 'react';
import { IC } from '../data';

export const NavCtx = createContext({ go: () => {} });
export const useNav = () => useContext(NavCtx);

/** Internal link with the premium curtain transition. Renders a real <a href> for crawlers. */
export function TLink({ to, className, children, ...rest }) {
  const { go } = useNav();
  const onClick = (e) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0 || rest.target) return;
    e.preventDefault();
    go(to);
  };
  return <a href={to} className={className} onClick={onClick} {...rest}>{children}</a>;
}

export const Icon = ({ k }) => (
  <div className="ic"><svg viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: IC[k] }} /></div>
);

/** Splits text into words for the line-reveal heading animation, keeping nested elements. */
function split(node, c) {
  if (typeof node === 'string') {
    return node.split(/(\s+)/).filter(Boolean).map((p, k) =>
      /^\s+$/.test(p) ? ' ' : <span className="w" key={k} style={{ '--i': c.i++ }}><i>{p}</i></span>);
  }
  if (Array.isArray(node)) return node.map((n, k) => <Fragment key={k}>{split(n, c)}</Fragment>);
  if (isValidElement(node)) return cloneElement(node, {}, split(node.props.children, c));
  return node;
}
export const H2 = ({ children }) => <h2 className="sw">{split(children, { i: 0 })}</h2>;
export const H1 = ({ children }) => <h1 className="sw">{split(children, { i: 0 })}</h1>;

export function Counter({ n, s = '' }) {
  const ref = useRef(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf;
    const io = new IntersectionObserver((es) => {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      let t0 = null;
      const step = (t) => {
        t0 = t0 || t;
        const p = Math.min((t - t0) / 1500, 1);
        setV(Math.round(n * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [n]);
  return <b ref={ref}>{v}{s}</b>;
}

export function useCountTo(target) {
  const [v, setV] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const f = from.current, t0 = performance.now();
    let raf;
    const step = (t) => {
      const p = Math.min((t - t0) / 600, 1);
      const val = Math.round(f + (target - f) * p);
      setV(val); from.current = val;
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return v;
}

export const Chips = ({ items, style }) => <div className="chips" style={style}>{items.map((x) => <span key={x}>{x}</span>)}</div>;
