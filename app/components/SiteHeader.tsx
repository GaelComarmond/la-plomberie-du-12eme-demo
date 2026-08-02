"use client";

import Image from "next/image";
import { useState } from "react";

import {
  PHONE_DISPLAY,
  PHONE_LINK,
  SITE_NAME,
} from "../lib/site";

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M7.8 3.7 10.5 8 8.3 9.8a14.8 14.8 0 0 0 5.9 5.9l1.8-2.2 4.3 2.7c.5.3.7.9.5 1.5l-.8 2.4c-.2.7-.9 1.2-1.7 1.1C10.2 20.5 3.5 13.8 2.8 5.7c-.1-.8.4-1.5 1.1-1.7l2.4-.8c.6-.2 1.2 0 1.5.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="page-shell site-header-inner">
        <a
          className="site-brand"
          href="#accueil"
          aria-label={`${SITE_NAME}, accueil`}
          onClick={closeMenu}
        >
          <Image
            src="/la-plomberie-du-12eme/logo.png"
            alt={SITE_NAME}
            width={1380}
            height={325}
            priority
          />
        </a>

        <nav
          className={`site-nav ${menuOpen ? "site-nav-open" : ""}`}
          aria-label="Navigation principale"
        >
          <a href="#services" onClick={closeMenu}>
            Services
          </a>
          <a href="#approche" onClick={closeMenu}>
            Approche
          </a>
          <a href="#horaires" onClick={closeMenu}>
            Horaires
          </a>
          <a href="#devis" onClick={closeMenu}>
            Devis
          </a>
          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>

          <a className="site-nav-mobile-phone" href={`tel:${PHONE_LINK}`}>
            <PhoneIcon />
            {PHONE_DISPLAY}
          </a>
        </nav>

        <div className="site-header-actions">
          <a className="site-header-phone" href={`tel:${PHONE_LINK}`}>
            <PhoneIcon />
            <span>{PHONE_DISPLAY}</span>
          </a>

          <a className="site-header-quote" href="#devis">
            Demander un devis
          </a>

          <button
            type="button"
            className={`site-menu-toggle ${menuOpen ? "site-menu-toggle-open" : ""}`}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((current) => !current)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
