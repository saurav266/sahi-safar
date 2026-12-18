import { useCallback, useEffect, useRef, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { NavCtx } from './ui';
import { applyMeta } from '../seo';
import { waLink } from '../config';

function useRevealObserver(dep) {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((x) => {
      if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); }
    }), { threshold: 0.12 });
    document.querySelectorAll('.rv,.rvi').forEach((e) => io.observe(e));
    const t = setTimeout(() => document.querySelectorAll('.rv').forEach((e) => { e.style.transitionDelay = ''; }), 4000);
    return () => { io.disconnect(); clearTimeout(t); };
  }, [dep]);
}

/** Gold cursor ring, card spotlight, 3D tilt on fleet cards and magnetic buttons (mouse devices only). */
function usePointerFx() {
  useEffect(() => {
    if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    const ring = document.getElementById('cur'), dot = document.getElementById('cd');
    if (!ring || !dot) return;
    let x = 0, y = 0, tx = 0, ty = 0, tc = null, mb = null, raf;
    const loop = () => { x += (tx - x) * 0.16; y += (ty - y) * 0.16; ring.style.transform = `translate(${x}px,${y}px)`; raf = requestAnimationFrame(loop); };
    loop();
    const leave = () => { ring.classList.remove('v'); dot.classList.remove('v'); };
    const move = (e) => {
      tx = e.clientX; ty = e.clientY;
      dot.style.transform = `translate(${tx}px,${ty}px)`;
      ring.classList.add('v'); dot.classList.add('v');
      const t = e.target;
      if (!t.closest) return;
      ring.classList.toggle('h', !!t.closest('a,button,.bt,summary,select,input,[data-k]'));
      const c = t.closest('.card,.cc');
      if (c) { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px'); }
      const k = t.closest('.cc');
      if (tc && tc !== k) { const o = tc; o.style.transition = 'transform .6s cubic-bezier(.2,.8,.2,1)'; o.style.transform = ''; setTimeout(() => { o.style.transition = ''; }, 650); tc = null; }
      if (k) { const r = k.getBoundingClientRect(); k.style.transition = 'transform .12s'; k.style.transform = `perspective(900px) rotateY(${((e.clientX - r.left) / r.width - 0.5) * 10}deg) rotateX(${-((e.clientY - r.top) / r.height - 0.5) * 10}deg) translateY(-8px)`; tc = k; }
      const m = t.closest('.btn');
      if (mb && mb !== m) { mb.style.translate = ''; mb = null; }
      if (m) { const r = m.getBoundingClientRect(); m.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.2}px ${(e.clientY - r.top - r.height / 2) * 0.3}px`; mb = m; }
    };
    document.addEventListener('pointermove', move);
    document.documentElement.addEventListener('pointerleave', leave);
    return () => { document.removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', leave); cancelAnimationFrame(raf); };
  }, []);
}

export default function Layout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [tick, setTick] = useState(0);
  const pb = useRef(null);

  const go = useCallback((to) => {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) { navigate(to); return; }
    setTick((t) => t + 1);
    setTimeout(() => navigate(to), 440);
  }, [navigate]);

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); applyMeta(pathname); }, [pathname]);
  useRevealObserver(pathname);
  usePointerFx();
  useEffect(() => {
    const onScroll = () => { if (pb.current) pb.current.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`; };
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  return (
    <NavCtx.Provider value={{ go }}>
      <div id="pb" ref={pb} />
      <Header pathname={pathname} />
      <main><div className="pg on" key={pathname}><Outlet /></div></main>
      <Footer />
      <a className="wa" href={waLink('Hello Sahi Safar, I need a car.')} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 00-8.6 15l-1.4 5 5.1-1.3A10 10 0 1012 2zm0 1.8a8.2 8.2 0 11-4.2 15.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 0112 3.8zM8.7 7.5c-.2 0-.4.1-.6.3-.2.3-.8.8-.8 2s.9 2.3 1 2.5c.1.2 1.7 2.7 4.2 3.7 2 .8 2.5.7 2.9.6.5-.1 1.4-.6 1.6-1.2.2-.5.2-1 .1-1.1l-.4-.2-1.5-.7c-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1-.9-.4-1.7-.9-2.4-1.8-.2-.3-.4-.6-.5-.8l.4-.5.3-.4v-.4l-.7-1.7c-.2-.4-.4-.4-.6-.4z" /></svg>
      </a>
      <div id="cur" /><div id="cd" />
      {tick > 0 && <div id="cv" key={tick} className="go"><img src="/images/sahi-safar-logo.webp" alt="" /></div>}
    </NavCtx.Provider>
  );
}
