import { useEffect, useState } from 'react';
import { TLink } from './ui';
import { normPath } from '../seo';

const LINKS = [['/', 'Home'], ['/cars/', 'Our cars'], ['/destinations/', 'Destinations'], ['/pricing/', 'Pricing'], ['/about/', 'About']];

export default function Header({ pathname }) {
  const [open, setOpen] = useState(false);
  const here = normPath(pathname);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [open]);
  useEffect(() => { setOpen(false); }, [pathname]);
  return (
    <header id="hd">
      <div className="wrap nav">
        <TLink to="/" className="brand"><img src="/images/sahi-safar-logo.webp" width="400" height="400" alt="Sahi Safar logo" />Sahi Safar</TLink>
        <button className={'burger' + (open ? ' o' : '')} aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /></button>
        <nav className={'links' + (open ? ' o' : '')} aria-label="Main">
          {LINKS.map(([to, label]) => (
            <TLink key={to} to={to} className={here === to ? 'act' : ''} aria-current={here === to ? 'page' : undefined}>{label}</TLink>
          ))}
          <TLink to="/book/" className="btn btn-g">Book a ride</TLink>
        </nav>
      </div>
    </header>
  );
}
