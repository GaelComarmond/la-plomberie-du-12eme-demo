"use client";

import {
  ChangeEvent,
  FormEvent,
  useMemo,
  useRef,
  useState,
} from "react";

import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import {
  ADDRESS,
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  PHONE_DISPLAY,
  PHONE_LINK,
  SERVICE_AREA,
  SITE_NAME,
} from "./lib/site";

const serviceGroups = [
  {
    number: "01",
    title: "Fuites & tuyauterie",
    summary:
      "Repérer l’origine d’une fuite et remettre la canalisation ou l’équipement en état.",
    items: [
      "Recherche de fuite",
      "Réparation de tuyauterie",
      "Dépannage de plomberie",
    ],
  },
  {
    number: "02",
    title: "WC & évacuations",
    summary:
      "Installer, réparer ou déboucher les équipements liés aux toilettes et aux évacuations.",
    items: [
      "Installation de WC",
      "Réparation de WC",
      "Débouchage de canalisation",
    ],
  },
  {
    number: "03",
    title: "Robinetterie & douche",
    summary:
      "Poser ou réparer les équipements sanitaires utilisés au quotidien.",
    items: [
      "Installation de robinetterie",
      "Réparation de robinetterie",
      "Installation de douche",
    ],
  },
  {
    number: "04",
    title: "Chauffe-eau",
    summary:
      "Intervenir sur la production d’eau chaude selon l’état de l’installation.",
    items: ["Installation de chauffe-eau", "Réparation de chauffe-eau"],
  },
  {
    number: "05",
    title: "Chauffage",
    summary:
      "Prendre en charge les besoins de chauffage, de l’intervention ponctuelle au suivi de l’installation.",
    items: [
      "Dépannage chauffage",
      "Installation de chauffage",
      "Entretien et maintenance",
    ],
  },
];

const approachPoints = [
  {
    number: "01",
    title: "Comprendre",
    text: "Identifier le problème et le contexte avant de définir l’intervention adaptée.",
  },
  {
    number: "02",
    title: "Expliquer",
    text: "Présenter clairement la solution proposée et les travaux nécessaires.",
  },
  {
    number: "03",
    title: "Intervenir",
    text: "Réaliser le dépannage, la réparation ou l’installation selon le besoin constaté.",
  },
];

const businessHours = [
  { day: "Lundi", hours: "09h00 – 20h00" },
  { day: "Mardi", hours: "09h00 – 20h00" },
  { day: "Mercredi", hours: "09h00 – 20h00" },
  { day: "Jeudi", hours: "09h00 – 20h00" },
  { day: "Vendredi", hours: "09h00 – 20h00" },
  { day: "Samedi", hours: "10h00 – 18h00" },
  { day: "Dimanche", hours: "Fermé" },
];

const quoteServices = [
  "Recherche de fuite",
  "Réparation de tuyauterie",
  "Débouchage de canalisation",
  "Installation de WC",
  "Réparation de WC",
  "Installation de robinetterie",
  "Réparation de robinetterie",
  "Installation de douche",
  "Installation de chauffe-eau",
  "Réparation de chauffe-eau",
  "Chauffage",
  "Autre demande",
];

const urgencyOptions = [
  "Dès que possible",
  "Dans les 24 à 48 heures",
  "Dans la semaine",
  "Date flexible",
];

const propertyTypes = [
  "Appartement",
  "Maison",
  "Local professionnel",
  "Copropriété",
  "Autre",
];

const preferredTimes = [
  "Matin",
  "Après-midi",
  "Fin de journée",
  "Peu importe",
];

type QuoteData = {
  services: string[];
  urgency: string;
  propertyType: string;
  details: string;
  address: string;
  postcode: string;
  preferredDate: string;
  preferredTime: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  consent: boolean;
  companyWebsite: string;
};

const initialQuoteData: QuoteData = {
  services: [],
  urgency: "",
  propertyType: "",
  details: "",
  address: "",
  postcode: "",
  preferredDate: "",
  preferredTime: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  consent: false,
  companyWebsite: "",
};

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M5 12h13M13 6l6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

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

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle
        cx="12"
        cy="9"
        r="2.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle
        cx="12"
        cy="12"
        r="8.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M12 7.5V12l3.2 2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="m5 12.5 4.2 4.2L19 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CameraIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 7.5h4l1.4-2h5.2l1.4 2h4a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9.5a2 2 0 0 1 2-2Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle
        cx="12"
        cy="13.5"
        r="3.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      />
    </svg>
  );
}

function DropIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path
        d="M16 3.5S7.5 12.8 7.5 20a8.5 8.5 0 0 0 17 0C24.5 12.8 16 3.5 16 3.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M12 21.2a4.3 4.3 0 0 0 4.2 3.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function QuoteWorkflow() {
  const [step, setStep] = useState(0);
  const [quoteData, setQuoteData] = useState<QuoteData>(initialQuoteData);
  const [photos, setPhotos] = useState<File[]>([]);
  const [formError, setFormError] = useState("");
  const [submissionStatus, setSubmissionStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [confirmationSent, setConfirmationSent] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const stepTitles = [
    "Le besoin",
    "Le contexte",
    "Le rendez-vous",
    "Vos coordonnées",
  ];

  const selectedPhotoSize = useMemo(
    () => photos.reduce((total, photo) => total + photo.size, 0),
    [photos],
  );

  function updateField<K extends keyof QuoteData>(
    key: K,
    value: QuoteData[K],
  ) {
    setQuoteData((current) => ({ ...current, [key]: value }));
    setFormError("");
  }

  function toggleService(service: string) {
    setQuoteData((current) => {
      const selected = current.services.includes(service);

      return {
        ...current,
        services: selected
          ? current.services.filter((item) => item !== service)
          : [...current.services, service],
      };
    });
    setFormError("");
  }

  function validateCurrentStep() {
    if (step === 0) {
      if (quoteData.services.length === 0) {
        return "Sélectionnez au moins un service.";
      }

      if (!quoteData.urgency) {
        return "Indiquez le délai souhaité.";
      }
    }

    if (step === 1 && !quoteData.propertyType) {
      return "Sélectionnez le type de lieu.";
    }

    if (step === 2) {
      if (!quoteData.address.trim()) {
        return "Indiquez l’adresse de l’intervention.";
      }

      if (!quoteData.postcode.trim()) {
        return "Indiquez le code postal.";
      }

      if (!quoteData.preferredDate) {
        return "Choisissez une date souhaitée.";
      }

      if (!quoteData.preferredTime) {
        return "Sélectionnez un moment de la journée.";
      }
    }

    return "";
  }

  function goToNextStep() {
    const error = validateCurrentStep();

    if (error) {
      setFormError(error);
      return;
    }

    setStep((current) => Math.min(current + 1, stepTitles.length - 1));
    setFormError("");
  }

  function handlePhotoSelection(event: ChangeEvent<HTMLInputElement>) {
    const incomingFiles = Array.from(event.target.files ?? []);

    if (incomingFiles.length === 0) {
      return;
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    const validFiles: File[] = [];

    for (const file of incomingFiles) {
      if (!allowedTypes.includes(file.type)) {
        setFormError(
          "Les photographies doivent être au format JPG, PNG ou WebP.",
        );
        continue;
      }

      if (file.size > 4 * 1024 * 1024) {
        setFormError(`${file.name} dépasse la limite de 4 Mo par image.`);
        continue;
      }

      validFiles.push(file);
    }

    setPhotos((current) => [...current, ...validFiles].slice(0, 5));

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function removePhoto(index: number) {
    setPhotos((current) =>
      current.filter((_, photoIndex) => photoIndex !== index),
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (
      !quoteData.firstName.trim() ||
      !quoteData.lastName.trim() ||
      !quoteData.email.trim() ||
      !quoteData.phone.trim()
    ) {
      setFormError(
        "Indiquez votre nom, votre adresse e-mail et votre téléphone.",
      );
      return;
    }

    if (!quoteData.consent) {
      setFormError(
        `Vous devez autoriser ${SITE_NAME} à utiliser ces informations pour traiter votre demande.`,
      );
      return;
    }

    setSubmissionStatus("sending");
    setFormError("");

    const formData = new FormData();

    quoteData.services.forEach((service) => {
      formData.append("services", service);
    });

    formData.append("urgency", quoteData.urgency);
    formData.append("propertyType", quoteData.propertyType);
    formData.append("details", quoteData.details);
    formData.append("address", quoteData.address);
    formData.append("postcode", quoteData.postcode);
    formData.append("preferredDate", quoteData.preferredDate);
    formData.append("preferredTime", quoteData.preferredTime);
    formData.append("firstName", quoteData.firstName);
    formData.append("lastName", quoteData.lastName);
    formData.append("email", quoteData.email);
    formData.append("phone", quoteData.phone);
    formData.append("companyWebsite", quoteData.companyWebsite);

    photos.forEach((photo) => {
      formData.append("photos", photo);
    });

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        body: formData,
      });

      const result = (await response.json()) as {
        ok?: boolean;
        message?: string;
        confirmationSent?: boolean;
      };

      if (!response.ok || !result.ok) {
        throw new Error(
          result.message ||
            "La demande n’a pas pu être envoyée. Veuillez réessayer.",
        );
      }

      setConfirmationSent(result.confirmationSent !== false);
      setSubmissionStatus("success");
    } catch (error) {
      setSubmissionStatus("error");
      setFormError(
        error instanceof Error
          ? error.message
          : "Une erreur est survenue pendant l’envoi.",
      );
    }
  }

  if (submissionStatus === "success") {
    return (
      <div className="quote-success">
        <span className="quote-success-icon">
          <CheckIcon />
        </span>
        <p className="section-kicker">Demande reçue</p>
        <h2>Votre demande a bien été transmise.</h2>
        <p>
          Les informations envoyées permettent maintenant d’examiner votre
          besoin avant de vous recontacter.
        </p>

        {!confirmationSent ? (
          <p className="quote-confirmation-warning">
            La demande a bien été reçue, mais l’e-mail de confirmation n’a pas
            pu être délivré.
          </p>
        ) : null}

        <a className="button button-blue" href={`tel:${PHONE_LINK}`}>
          <PhoneIcon />
          Appeler directement
        </a>
      </div>
    );
  }

  return (
    <form className="quote-workflow" onSubmit={handleSubmit}>
      <div className="quote-progress" aria-label="Étapes de la demande">
        {stepTitles.map((title, index) => (
          <button
            type="button"
            className={[
              "quote-progress-item",
              index === step ? "quote-progress-active" : "",
              index < step ? "quote-progress-complete" : "",
            ]
              .filter(Boolean)
              .join(" ")}
            onClick={() => {
              if (index <= step) {
                setStep(index);
                setFormError("");
              }
            }}
            key={title}
          >
            <span>{index < step ? <CheckIcon /> : index + 1}</span>
            <strong>{title}</strong>
          </button>
        ))}
      </div>

      <div className="quote-panel">
        <div className="quote-panel-heading">
          <span>Étape {String(step + 1).padStart(2, "0")}</span>
          <h3>{stepTitles[step]}</h3>
        </div>

        {step === 0 ? (
          <div className="quote-step">
            <fieldset className="quote-fieldset">
              <legend>Quelle intervention faut-il prévoir ?</legend>
              <p>Sélectionnez une ou plusieurs options.</p>

              <div className="quote-service-grid">
                {quoteServices.map((service) => {
                  const selected = quoteData.services.includes(service);

                  return (
                    <button
                      type="button"
                      className={`quote-service-choice ${selected ? "quote-service-choice-selected" : ""}`}
                      onClick={() => toggleService(service)}
                      aria-pressed={selected}
                      key={service}
                    >
                      <span>{selected ? <CheckIcon /> : <DropIcon />}</span>
                      <strong>{service}</strong>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="quote-fieldset">
              <legend>Dans quel délai ?</legend>
              <div className="quote-radio-grid quote-radio-grid-four">
                {urgencyOptions.map((option) => (
                  <label
                    className={`quote-radio-card ${quoteData.urgency === option ? "quote-radio-card-selected" : ""}`}
                    key={option}
                  >
                    <input
                      type="radio"
                      name="urgency"
                      value={option}
                      checked={quoteData.urgency === option}
                      onChange={() => updateField("urgency", option)}
                    />
                    <span />
                    <strong>{option}</strong>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        ) : null}

        {step === 1 ? (
          <div className="quote-step">
            <fieldset className="quote-fieldset">
              <legend>Quel est le type de lieu ?</legend>
              <div className="quote-radio-grid quote-radio-grid-five">
                {propertyTypes.map((type) => (
                  <label
                    className={`quote-radio-card ${quoteData.propertyType === type ? "quote-radio-card-selected" : ""}`}
                    key={type}
                  >
                    <input
                      type="radio"
                      name="propertyType"
                      value={type}
                      checked={quoteData.propertyType === type}
                      onChange={() => updateField("propertyType", type)}
                    />
                    <span />
                    <strong>{type}</strong>
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="quote-textarea-label">
              <span>Décrivez le problème</span>
              <textarea
                value={quoteData.details}
                onChange={(event) => updateField("details", event.target.value)}
                placeholder="Exemple : fuite sous l’évier, WC qui fuit, chauffe-eau qui ne fonctionne plus…"
                rows={6}
              />
            </label>

            <div className="quote-photo-area">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple
                onChange={handlePhotoSelection}
                className="quote-photo-input"
                id="quote-photos"
              />

              <label htmlFor="quote-photos" className="quote-photo-button">
                <CameraIcon />
                <span>
                  <strong>Ajouter des photographies</strong>
                  <small>JPG, PNG ou WebP · 5 images maximum · 4 Mo chacune</small>
                </span>
              </label>

              {photos.length > 0 ? (
                <div className="quote-photo-list">
                  {photos.map((photo, index) => (
                    <div
                      className="quote-photo-item"
                      key={`${photo.name}-${index}`}
                    >
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <div>
                        <strong>{photo.name}</strong>
                        <small>{(photo.size / 1024 / 1024).toFixed(2)} Mo</small>
                      </div>
                      <button
                        type="button"
                        onClick={() => removePhoto(index)}
                        aria-label={`Supprimer ${photo.name}`}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                  <p>
                    Taille totale : {(selectedPhotoSize / 1024 / 1024).toFixed(2)}
                    Mo
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="quote-step">
            <div className="quote-fields-two quote-address-fields">
              <label className="quote-input-label quote-input-wide">
                <span>Adresse de l’intervention</span>
                <input
                  type="text"
                  value={quoteData.address}
                  onChange={(event) => updateField("address", event.target.value)}
                  autoComplete="street-address"
                  placeholder="Numéro et nom de rue"
                />
              </label>

              <label className="quote-input-label">
                <span>Code postal</span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={quoteData.postcode}
                  onChange={(event) =>
                    updateField("postcode", event.target.value)
                  }
                  autoComplete="postal-code"
                  placeholder="75012"
                />
              </label>
            </div>

            <div className="quote-fields-two">
              <label className="quote-input-label">
                <span>Date souhaitée</span>
                <input
                  type="date"
                  value={quoteData.preferredDate}
                  onChange={(event) =>
                    updateField("preferredDate", event.target.value)
                  }
                />
              </label>

              <label className="quote-select-label">
                <span>Moment souhaité</span>
                <select
                  value={quoteData.preferredTime}
                  onChange={(event) =>
                    updateField("preferredTime", event.target.value)
                  }
                >
                  <option value="">Choisir un créneau</option>
                  {preferredTimes.map((time) => (
                    <option value={time} key={time}>
                      {time}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="quote-zone-note">
              <PinIcon />
              <div>
                <span>Zone principale</span>
                <strong>{SERVICE_AREA}</strong>
                <p>
                  La date et la possibilité d’intervention restent à confirmer
                  après réception de la demande.
                </p>
              </div>
            </div>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="quote-step">
            <div className="quote-fields-two">
              <label className="quote-input-label">
                <span>Prénom</span>
                <input
                  type="text"
                  value={quoteData.firstName}
                  onChange={(event) =>
                    updateField("firstName", event.target.value)
                  }
                  autoComplete="given-name"
                />
              </label>

              <label className="quote-input-label">
                <span>Nom</span>
                <input
                  type="text"
                  value={quoteData.lastName}
                  onChange={(event) =>
                    updateField("lastName", event.target.value)
                  }
                  autoComplete="family-name"
                />
              </label>
            </div>

            <div className="quote-fields-two">
              <label className="quote-input-label">
                <span>Adresse e-mail</span>
                <input
                  type="email"
                  value={quoteData.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  autoComplete="email"
                />
              </label>

              <label className="quote-input-label">
                <span>Téléphone</span>
                <input
                  type="tel"
                  value={quoteData.phone}
                  onChange={(event) => updateField("phone", event.target.value)}
                  autoComplete="tel"
                />
              </label>
            </div>

            <label className="quote-consent">
              <input
                type="checkbox"
                checked={quoteData.consent}
                onChange={(event) =>
                  updateField("consent", event.target.checked)
                }
              />
              <span>
                J’autorise {SITE_NAME} à utiliser les informations transmises
                uniquement afin de traiter cette demande et de me recontacter.
              </span>
            </label>

            <label className="quote-honeypot" aria-hidden="true">
              Site internet de l’entreprise
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={quoteData.companyWebsite}
                onChange={(event) =>
                  updateField("companyWebsite", event.target.value)
                }
              />
            </label>

            <div className="quote-summary">
              <span>Récapitulatif</span>
              <div>
                <strong>Service</strong>
                <p>{quoteData.services.join(", ")}</p>
              </div>
              <div>
                <strong>Délai</strong>
                <p>{quoteData.urgency}</p>
              </div>
              <div>
                <strong>Lieu</strong>
                <p>
                  {quoteData.address}, {quoteData.postcode}
                </p>
              </div>
            </div>
          </div>
        ) : null}

        {formError ? (
          <p className="quote-error" role="alert">
            {formError}
          </p>
        ) : null}

        <div className="quote-navigation">
          {step > 0 ? (
            <button
              type="button"
              className="quote-back"
              onClick={() => {
                setStep((current) => Math.max(current - 1, 0));
                setFormError("");
              }}
            >
              ← Étape précédente
            </button>
          ) : (
            <span />
          )}

          {step < stepTitles.length - 1 ? (
            <button type="button" className="quote-next" onClick={goToNextStep}>
              Continuer
              <ArrowIcon />
            </button>
          ) : (
            <button
              type="submit"
              className="quote-next"
              disabled={submissionStatus === "sending"}
            >
              {submissionStatus === "sending"
                ? "Envoi en cours…"
                : "Envoyer la demande"}
              <ArrowIcon />
            </button>
          )}
        </div>
      </div>
    </form>
  );
}

export default function Home() {
  return (
    <main className="site-page">
      <div className="demo-banner">
        Concept de site non officiel créé à titre de démonstration pour {SITE_NAME}.
      </div>

      <SiteHeader />

      <section className="hero-section" id="accueil">
        <div className="hero-grid-lines" aria-hidden="true" />
        <div className="page-shell hero-layout">
          <div className="hero-copy">
            <p className="section-kicker">Paris 12e · Plomberie & chauffage</p>
            <h1>
              Des solutions fiables,
              <span> pour votre plomberie.</span>
            </h1>
            <p className="hero-lead">
              Recherche de fuite, débouchage, WC, robinetterie, douche,
              chauffe-eau, tuyauterie et chauffage pour les particuliers et les
              entreprises.
            </p>

            <div className="hero-actions">
              <a className="button button-blue" href="#devis">
                Demander un devis
                <ArrowIcon />
              </a>
              <a className="button button-ink" href={`tel:${PHONE_LINK}`}>
                <PhoneIcon />
                {PHONE_DISPLAY}
              </a>
            </div>

            <div className="hero-trust-row">
              <div className="hero-rating">
                <strong>{GOOGLE_RATING}</strong>
                <span>★★★★★</span>
                <p>{GOOGLE_REVIEW_COUNT} avis Google</p>
              </div>
              <div className="hero-trust-detail">
                <span>Adresse</span>
                <strong>{ADDRESS}</strong>
              </div>
            </div>
          </div>

          <aside className="hero-work-order" aria-label="Informations principales">
            <div className="hero-logo-panel">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/la-plomberie-du-12eme/logo.png"
                alt={SITE_NAME}
              />
            </div>

            <div className="work-order-header">
              <span>Fiche intervention</span>
              <strong>Paris / 12</strong>
            </div>

            <div className="work-order-line">
              <PinIcon />
              <div>
                <span>Atelier</span>
                <strong>{ADDRESS}</strong>
              </div>
            </div>

            <div className="work-order-line">
              <ClockIcon />
              <div>
                <span>Ouverture</span>
                <strong>Lun.–ven. 09h00–20h00</strong>
              </div>
            </div>

            <a className="work-order-call" href={`tel:${PHONE_LINK}`}>
              <span>Contact direct</span>
              <strong>{PHONE_DISPLAY}</strong>
              <ArrowIcon />
            </a>
          </aside>
        </div>
      </section>

      <section className="service-ribbon" aria-label="Principaux services">
        <div className="service-ribbon-track">
          <span>Fuites</span>
          <i />
          <span>Débouchage</span>
          <i />
          <span>WC</span>
          <i />
          <span>Robinetterie</span>
          <i />
          <span>Chauffe-eau</span>
          <i />
          <span>Chauffage</span>
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="page-shell section-heading">
          <p className="section-kicker">01 / Services</p>
          <h2>Une lecture simple de chaque intervention.</h2>
          <p>
            Les prestations sont regroupées par besoin pour éviter les doublons
            et identifier rapidement le bon type d’intervention.
          </p>
        </div>

        <div className="page-shell services-list">
          {serviceGroups.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-card-number">{service.number}</div>
              <div className="service-card-copy">
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
              </div>
              <ul>
                {service.items.map((item) => (
                  <li key={item}>
                    <CheckIcon />
                    {item}
                  </li>
                ))}
              </ul>
              <a href="#devis" aria-label={`Demander un devis pour ${service.title}`}>
                <ArrowIcon />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="approach-section" id="approche">
        <div className="page-shell approach-layout">
          <div className="approach-heading">
            <p className="section-kicker section-kicker-light">02 / Approche</p>
            <h2>De l’écoute du besoin à la remise en service.</h2>
            <p>
              Une intervention efficace commence par un problème bien compris
              et une solution expliquée sans détour.
            </p>
          </div>

          <div className="approach-steps">
            {approachPoints.map((point) => (
              <article key={point.number}>
                <span>{point.number}</span>
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="proof-section">
        <div className="page-shell proof-grid">
          <div>
            <strong>5,0</strong>
            <span>★★★★★</span>
            <p>{GOOGLE_REVIEW_COUNT} avis Google</p>
          </div>
          <div>
            <strong>Paris 12e</strong>
            <p>Une adresse locale au 14 Rue Parrot.</p>
          </div>
          <div>
            <strong>Particuliers & entreprises</strong>
            <p>Des interventions adaptées au logement comme au local professionnel.</p>
          </div>
        </div>
      </section>

      <section className="hours-section" id="horaires">
        <div className="page-shell hours-layout">
          <div className="hours-heading">
            <p className="section-kicker">03 / Horaires</p>
            <h2>Une large amplitude en semaine.</h2>
            <p>
              Les horaires ci-dessous reprennent les informations publiques de
              l’établissement.
            </p>
          </div>

          <div className="hours-table">
            {businessHours.map((item) => (
              <div key={item.day}>
                <span>{item.day}</span>
                <strong>{item.hours}</strong>
              </div>
            ))}
          </div>

          <a className="hours-address" href={`tel:${PHONE_LINK}`}>
            <PhoneIcon />
            <div>
              <span>Appeler l’atelier</span>
              <strong>{PHONE_DISPLAY}</strong>
            </div>
            <ArrowIcon />
          </a>
        </div>
      </section>

      <section className="quote-section" id="devis">
        <div className="page-shell quote-section-heading">
          <p className="section-kicker section-kicker-light">04 / Devis en ligne</p>
          <h2>Décrivez le besoin. Ajoutez des photos. Transmettez une demande claire.</h2>
          <p>
            Le formulaire structure les informations utiles avant le premier
            échange, sans ajouter de questions inutiles.
          </p>
        </div>

        <div className="page-shell">
          <QuoteWorkflow />
        </div>
      </section>

      <section className="contact-section">
        <div className="page-shell contact-layout">
          <div>
            <p className="section-kicker">Contact direct</p>
            <h2>Un problème à présenter maintenant ?</h2>
          </div>
          <a href={`tel:${PHONE_LINK}`}>
            <PhoneIcon />
            <span>Appeler</span>
            <strong>{PHONE_DISPLAY}</strong>
          </a>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
