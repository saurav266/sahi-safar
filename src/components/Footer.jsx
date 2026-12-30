
import { TLink } from './ui';
import { SITE } from '../config';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="brand">
          <img
            src="/images/sahi-safar-logo.webp"
            width="400"
            height="400"
            alt=""
          />
          Sahi Safar
        </div>

        <p style={{ margin: 0 }}>
          Manzil aapki, zimmedari humari.
        </p>

        <div className="lk">
          <a href={`tel:${SITE.phone}`}>{SITE.phoneText}</a>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <span>sahisafar.in</span>
        </div>

        <div className="lk">
          <TLink to="/">Home</TLink>
          <TLink to="/cars/">Our cars</TLink>
          <TLink to="/destinations/">Destinations</TLink>
          <TLink to="/pricing/">Pricing</TLink>
          <TLink to="/about/">About</TLink>
          <TLink to="/book/">Book</TLink>
        </div>

        <p style={{ margin: 0, fontSize: '.85rem' }}>
          Built by{' '}
          <a
            href="https://trionexindia.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Trionex India Pvt. Ltd.
          </a>
        </p>

        <p style={{ margin: 0, fontSize: '.85rem' }}>
          © 2026 Sahi Safar. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
