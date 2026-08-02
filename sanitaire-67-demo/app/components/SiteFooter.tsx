import Image from "next/image";

const PHONE_DISPLAY = "06 18 51 78 02";
const PHONE_LINK = "0618517802";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-layout">
        <div>
          <span className="footer-logo-window">
            <Image
              src="/sanitaire-67/logo.png"
              alt="Sanitaire 67"
              width={1024}
              height={1536}
              className="footer-logo"
            />
          </span>

          <p>
            Plomberie, dépannage et installation sanitaire à Strasbourg,
            Illkirch-Graffenstaden et dans les environs.
          </p>
        </div>

        <div className="footer-details">
          <div>
            <span>Téléphone</span>
            <a href={`tel:${PHONE_LINK}`}>{PHONE_DISPLAY}</a>
          </div>

          <div>
            <span>Adresse</span>
            <p>
              19 rue de l’Industrie, 1er étage
              <br />
              67400 Illkirch-Graffenstaden
            </p>
          </div>
        </div>

        <div className="footer-links">
          <a href="#services">Services</a>
          <a href="#avis">Avis</a>
          <a href="#realisations">Réalisations</a>
          <a href="#devis">Demande de devis</a>
        </div>
      </div>

      <div className="page-shell footer-bottom">
        <span>Concept de démonstration non officiel.</span>
        <span>© {new Date().getFullYear()} Sanitaire 67</span>
      </div>
    </footer>
  );
}
