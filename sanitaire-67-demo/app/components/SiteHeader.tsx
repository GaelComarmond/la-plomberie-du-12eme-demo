import Image from "next/image";

const PHONE_DISPLAY = "06 18 51 78 02";
const PHONE_LINK = "0618517802";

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
  return (
    <header className="site-header">
      <a className="brand" href="#accueil" aria-label="Sanitaire 67, accueil">
        <span className="brand-image-window">
          <Image
            src="/sanitaire-67/logo.png"
            alt="Sanitaire 67"
            width={1024}
            height={1536}
            priority
            className="brand-image"
          />
        </span>
      </a>

      <nav className="site-navigation" aria-label="Navigation principale">
        <a href="#services">Services</a>
        <a href="#avis">Avis</a>
        <a href="#realisations">Réalisations</a>
        <a href="#devis">Devis</a>
      </nav>

      <a className="header-phone" href={`tel:${PHONE_LINK}`}>
        <PhoneIcon />
        <span>{PHONE_DISPLAY}</span>
      </a>
    </header>
  );
}
