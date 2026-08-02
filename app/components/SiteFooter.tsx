import Image from "next/image";

import {
  ADDRESS,
  PHONE_DISPLAY,
  PHONE_LINK,
  SERVICE_AREA,
  SITE_NAME,
} from "../lib/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="page-shell site-footer-grid">
        <div className="site-footer-brand">
          <Image
            src="/la-plomberie-du-12eme/logo.png"
            alt={SITE_NAME}
            width={1380}
            height={325}
          />
          <p>
            Plomberie, chauffe-eau et chauffage pour les particuliers et les
            entreprises à Paris 12e.
          </p>
        </div>

        <div className="site-footer-column">
          <span>Contact</span>
          <a className="site-footer-phone" href={`tel:${PHONE_LINK}`}>
            {PHONE_DISPLAY}
          </a>
          <a
            href="https://www.google.com/maps/search/?api=1&query=14+Rue+Parrot+75012+Paris"
            target="_blank"
            rel="noreferrer"
          >
            {ADDRESS}
          </a>
          <p>{SERVICE_AREA}</p>
        </div>

        <div className="site-footer-column site-footer-links">
          <span>Navigation</span>
          <a href="#services">Services</a>
          <a href="#approche">Approche</a>
          <a href="#horaires">Horaires</a>
          <a href="#devis">Demande de devis</a>
        </div>
      </div>

      <div className="page-shell site-footer-bottom">
        <span>Concept de site non officiel créé à titre de démonstration.</span>
        <span>
          © {new Date().getFullYear()} {SITE_NAME}
        </span>
      </div>
    </footer>
  );
}
