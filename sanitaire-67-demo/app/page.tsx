"use client";

import {
  ChangeEvent,
  FormEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";

const PHONE_DISPLAY = "06 18 51 78 02";
const PHONE_LINK = "0618517802";

const serviceGroups = [
  {
    number: "01",
    title: "Fuites et dépannages",
    description:
      "Identifier l’origine du problème et intervenir sur les éléments défectueux.",
    services: [
      "Détection de fuite d’eau",
      "Réparation de fuite",
      "Réparation de tuyauterie",
      "Dépannage de plomberie",
    ],
  },
  {
    number: "02",
    title: "Canalisations",
    description:
      "Rétablir l’évacuation et traiter les problèmes de canalisation intérieure ou extérieure.",
    services: [
      "Débouchage de canalisation",
      "Réparation de canalisation",
      "Réparation de plomberie extérieure",
      "Recherche de problème d’évacuation",
    ],
  },
  {
    number: "03",
    title: "Sanitaires et robinetterie",
    description:
      "Installer, remplacer ou réparer les équipements utilisés au quotidien.",
    services: [
      "Installation et réparation de robinet",
      "Installation et réparation de toilettes",
      "Installation et réparation de douche",
      "Installation sanitaire",
    ],
  },
  {
    number: "04",
    title: "Chauffe-eau",
    description:
      "Intervenir sur les équipements de production d’eau chaude et leurs raccordements.",
    services: [
      "Installation de chauffe-eau",
      "Réparation de chauffe-eau",
      "Remplacement d’équipement",
      "Diagnostic de panne",
    ],
  },
];

const reviews = [
  {
    name: "Viviana Bravo",
    date: "Il y a 2 mois",
    text: "Super, très professionnel et rapide ! Je recommande fortement.",
    translated: false,
  },
  {
    name: "Stéphanie Taiclet",
    date: "Il y a 2 semaines",
    text: "Rapidité d’intervention, très professionnel, bons conseils, merci.",
    translated: false,
  },
  {
    name: "Julien Eidenschenck",
    date: "Il y a 3 mois",
    text: "Merci beaucoup pour ce super service en soirée pour régler une fuite urgente dans la cuisine !",
    translated: false,
  },
  {
    name: "Quentin Walter",
    date: "Il y a 10 mois",
    text: "Un super professionnel, réactif, sympathique, je ne peux que recommander. Si vous avez un problème, vous pouvez compter sur lui.",
    translated: false,
  },
  {
    name: "Elena Prokopets",
    date: "Il y a un an",
    text: "Excellent service, très professionnel et efficace. Intervention en moins d’une heure et évier débouché en un rien de temps. Je recommande vivement.",
    translated: true,
  },
  {
    name: "Clara Guichard",
    date: "Il y a un mois",
    text: "Réactif et de bons conseils, un travail efficace qui marche comme neuf !",
    translated: false,
  },
];

const quoteServices = [
  "Fuite d’eau",
  "Canalisation bouchée",
  "Robinet ou mitigeur",
  "Toilettes",
  "Douche",
  "Chauffe-eau",
  "Tuyauterie",
  "Installation sanitaire",
  "Autre demande",
];

const propertyTypes = [
  "Appartement",
  "Maison",
  "Local professionnel",
  "Copropriété",
  "Autre",
];


const urgencyOptions = [
  "Urgence aujourd’hui",
  "Dans les 24 à 48 heures",
  "Dans la semaine",
  "Date flexible",
];

const appointmentTimes = [
  "Matin",
  "Après-midi",
  "Fin de journée",
  "Peu importe",
];

const galleryExamples = [
  {
    title: "Recherche et réparation de fuite",
    subtitle: "Exemple de galerie — photographies à fournir",
    sceneClass: "gallery-scene-leak",
  },
  {
    title: "Installation sanitaire",
    subtitle: "Exemple de galerie — photographies à fournir",
    sceneClass: "gallery-scene-installation",
  },
  {
    title: "Débouchage et remise en état",
    subtitle: "Exemple de galerie — photographies à fournir",
    sceneClass: "gallery-scene-drain",
  },
];

type QuoteData = {
  services: string[];
  urgency: string;
  propertyType: string;
  address: string;
  postcode: string;
  preferredDate: string;
  preferredTime: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  details: string;
  consent: boolean;
  companyWebsite: string;
};

const initialQuoteData: QuoteData = {
  services: [],
  urgency: "",
  propertyType: "",
  address: "",
  postcode: "",
  preferredDate: "",
  preferredTime: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  details: "",
  consent: false,
  companyWebsite: "",
};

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

function ReviewCarousel() {
  const [activeReview, setActiveReview] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveReview((current) => (current + 1) % reviews.length);
    }, 7000);

    return () => window.clearInterval(interval);
  }, []);

  const review = reviews[activeReview];

  function previousReview() {
    setActiveReview((current) =>
      current === 0 ? reviews.length - 1 : current - 1,
    );
  }

  function nextReview() {
    setActiveReview((current) => (current + 1) % reviews.length);
  }

  return (
    <div className="reviews-layout">
      <div className="reviews-summary">
        <span className="reviews-score">4,9</span>

        <div>
          <div className="reviews-stars" aria-label="Note de 4,9 sur 5">
            ★★★★★
          </div>

          <strong>349 avis Google</strong>

          <p>
            Une réputation locale déjà exceptionnelle, construite intervention
            après intervention.
          </p>
        </div>
      </div>

      <article className="featured-review">
        <div className="review-top">
          <span className="review-google">Avis Google</span>
          <span className="review-date">{review.date}</span>
        </div>

        <blockquote>“{review.text}”</blockquote>

        <div className="review-footer">
          <div>
            <strong>{review.name}</strong>

            {review.translated ? (
              <small>Traduit de l’anglais</small>
            ) : (
              <small>Avis public Google</small>
            )}
          </div>

          <div className="review-controls">
            <button
              type="button"
              onClick={previousReview}
              aria-label="Afficher l’avis précédent"
            >
              ←
            </button>

            <span>
              {String(activeReview + 1).padStart(2, "0")} /{" "}
              {String(reviews.length).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={nextReview}
              aria-label="Afficher l’avis suivant"
            >
              →
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}

function PlaceholderGallery() {
  const [activeGallery, setActiveGallery] = useState(0);
  const [position, setPosition] = useState(50);

  const gallery = galleryExamples[activeGallery];

  return (
    <div className="gallery-layout">
      <div className="gallery-copy">
        <p className="section-kicker">Réalisations</p>

        <h2>
          Les prochaines interventions pourraient devenir ses meilleures
          preuves.
        </h2>

        <p>
          La galerie montre comment des photographies avant et après pourraient
          renforcer encore davantage la confiance créée par les avis clients.
        </p>

        <div className="gallery-tabs">
          {galleryExamples.map((item, index) => (
            <button
              type="button"
              className={index === activeGallery ? "gallery-tab-active" : ""}
              onClick={() => {
                setActiveGallery(index);
                setPosition(50);
              }}
              key={item.title}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              {item.title}
            </button>
          ))}
        </div>
      </div>

      <div className="gallery-demo">
        <div className="gallery-demo-head">
          <div>
            <span>Exemple interactif</span>
            <strong>{gallery.title}</strong>
          </div>

          <small>{gallery.subtitle}</small>
        </div>

        <div className="placeholder-comparison">
          <div
            className={`placeholder-scene placeholder-scene-before ${gallery.sceneClass}`}
          >
            <span>Photo avant à ajouter</span>
          </div>

          <div
            className={`placeholder-scene placeholder-scene-after ${gallery.sceneClass}`}
            style={{
              clipPath: `inset(0 0 0 ${position}%)`,
            }}
          >
            <span>Photo après à ajouter</span>
          </div>

          <span className="placeholder-label placeholder-label-before">
            Avant
          </span>

          <span className="placeholder-label placeholder-label-after">
            Après
          </span>

          <span
            className="placeholder-divider"
            style={{ left: `${position}%` }}
            aria-hidden="true"
          >
            <span>↔</span>
          </span>

          <input
            type="range"
            min="0"
            max="100"
            value={position}
            onChange={(event) => setPosition(Number(event.target.value))}
            aria-label="Déplacer la séparation entre les exemples avant et après"
          />
        </div>

        <p className="gallery-disclaimer">
          Démonstration de mise en page uniquement. Ces visuels ne représentent
          pas des interventions réelles de Sanitaire 67.
        </p>
      </div>
    </div>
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
    "Votre besoin",
    "Le projet",
    "Le lieu et la date",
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
    setQuoteData((current) => ({
      ...current,
      [key]: value,
    }));

    setFormError("");
  }

  function toggleService(service: string) {
    setQuoteData((current) => {
      const alreadySelected = current.services.includes(service);

      return {
        ...current,
        services: alreadySelected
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
        return "Indiquez le niveau d’urgence.";
      }
    }

    if (step === 1) {
      if (!quoteData.propertyType) {
        return "Sélectionnez le type de propriété.";
      }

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
        setFormError(
          `${file.name} dépasse la limite autorisée de 4 Mo par image.`,
        );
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
        "Vous devez autoriser Sanitaire 67 à utiliser ces informations pour répondre à votre demande.",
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
    formData.append("address", quoteData.address);
    formData.append("postcode", quoteData.postcode);
    formData.append("preferredDate", quoteData.preferredDate);
    formData.append("preferredTime", quoteData.preferredTime);
    formData.append("firstName", quoteData.firstName);
    formData.append("lastName", quoteData.lastName);
    formData.append("email", quoteData.email);
    formData.append("phone", quoteData.phone);
    formData.append("details", quoteData.details);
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

        <h2>Votre demande de devis a bien été transmise.</h2>

        <p>
          Sanitaire 67 dispose maintenant des informations nécessaires pour
          comprendre votre besoin et vous recontacter.
        </p>

        {!confirmationSent ? (
          <p className="confirmation-warning">
            La demande a bien été reçue, mais l’e-mail de confirmation n’a pas
            pu être délivré.
          </p>
        ) : null}

        <a className="button button-dark" href={`tel:${PHONE_LINK}`}>
          <PhoneIcon />
          Appeler en cas d’urgence
        </a>
      </div>
    );
  }

  return (
    <form className="quote-workflow" onSubmit={handleSubmit}>
      <div className="quote-sidebar">
        <p className="section-kicker">Demande de devis</p>

        <h2>Expliquez votre besoin en quelques étapes.</h2>

        <p>
          Les réponses permettent de préparer l’intervention et de limiter les
          échanges inutiles.
        </p>

        <div className="quote-progress-list">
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
              <span>
                {index < step ? <CheckIcon /> : String(index + 1).padStart(2, "0")}
              </span>

              <strong>{title}</strong>
            </button>
          ))}
        </div>

        <div className="quote-phone-box">
          <span>Urgence immédiate ?</span>

          <a href={`tel:${PHONE_LINK}`}>
            <PhoneIcon />
            {PHONE_DISPLAY}
          </a>
        </div>
      </div>

      <div className="quote-form-panel">
        <div className="quote-mobile-progress">
          <span>
            Étape {step + 1} sur {stepTitles.length}
          </span>

          <strong>{stepTitles[step]}</strong>

          <div>
            <span
              style={{
                width: `${((step + 1) / stepTitles.length) * 100}%`,
              }}
            />
          </div>
        </div>

        {step === 0 ? (
          <div className="quote-step">
            <div className="quote-step-heading">
              <span>01</span>

              <div>
                <h3>Quel service vous faut-il ?</h3>

                <p>Vous pouvez sélectionner plusieurs éléments.</p>
              </div>
            </div>

            <div className="choice-grid choice-grid-services">
              {quoteServices.map((service) => {
                const selected = quoteData.services.includes(service);

                return (
                  <button
                    type="button"
                    className={`choice-button ${
                      selected ? "choice-button-selected" : ""
                    }`}
                    onClick={() => toggleService(service)}
                    key={service}
                  >
                    <span>{selected ? <CheckIcon /> : "+"}</span>
                    {service}
                  </button>
                );
              })}
            </div>

            <fieldset className="field-group">
              <legend>Quel est le niveau d’urgence ?</legend>

              <div className="choice-grid choice-grid-two">
                {urgencyOptions.map((option) => (
                  <button
                    type="button"
                    className={`choice-button ${
                      quoteData.urgency === option
                        ? "choice-button-selected"
                        : ""
                    }`}
                    onClick={() => updateField("urgency", option)}
                    key={option}
                  >
                    <span>
                      {quoteData.urgency === option ? <CheckIcon /> : ""}
                    </span>

                    {option}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
        ) : null}

        {step === 1 ? (
          <div className="quote-step">
            <div className="quote-step-heading">
              <span>02</span>

              <div>
                <h3>Parlez-nous du projet.</h3>

                <p>
                  Ces informations permettent d’évaluer plus rapidement le type
                  d’intervention nécessaire.
                </p>
              </div>
            </div>

            <fieldset className="field-group">
              <legend>Type de propriété</legend>

              <div className="choice-grid choice-grid-property">
                {propertyTypes.map((property) => (
                  <button
                    type="button"
                    className={`choice-button ${
                      quoteData.propertyType === property
                        ? "choice-button-selected"
                        : ""
                    }`}
                    onClick={() => updateField("propertyType", property)}
                    key={property}
                  >
                    <span>
                      {quoteData.propertyType === property ? (
                        <CheckIcon />
                      ) : (
                        ""
                      )}
                    </span>

                    {property}
                  </button>
                ))}
              </div>
            </fieldset>

            <label className="text-area-field">
              <span>Informations complémentaires</span>

              <textarea
                value={quoteData.details}
                onChange={(event) =>
                  updateField("details", event.target.value)
                }
                rows={6}
                placeholder="Décrivez le problème, les symptômes observés ou le type d’installation souhaité."
              />
            </label>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="quote-step">
            <div className="quote-step-heading">
              <span>03</span>

              <div>
                <h3>Où et quand faut-il intervenir ?</h3>

                <p>
                  La date demandée reste indicative jusqu’à la confirmation de
                  Sanitaire 67.
                </p>
              </div>
            </div>

            <div className="input-grid">
              <label className="input-field input-field-wide">
                <span>Adresse de l’intervention</span>

                <input
                  type="text"
                  value={quoteData.address}
                  onChange={(event) =>
                    updateField("address", event.target.value)
                  }
                  placeholder="Numéro et nom de rue"
                  autoComplete="street-address"
                />
              </label>

              <label className="input-field">
                <span>Code postal</span>

                <input
                  type="text"
                  value={quoteData.postcode}
                  onChange={(event) =>
                    updateField("postcode", event.target.value)
                  }
                  placeholder="67400"
                  inputMode="numeric"
                  autoComplete="postal-code"
                />
              </label>

              <label className="input-field">
                <span>Date souhaitée</span>

                <input
                  type="date"
                  value={quoteData.preferredDate}
                  onChange={(event) =>
                    updateField("preferredDate", event.target.value)
                  }
                />
              </label>
            </div>

            <fieldset className="field-group">
              <legend>Moment de la journée</legend>

              <div className="choice-grid choice-grid-two">
                {appointmentTimes.map((time) => (
                  <button
                    type="button"
                    className={`choice-button ${
                      quoteData.preferredTime === time
                        ? "choice-button-selected"
                        : ""
                    }`}
                    onClick={() => updateField("preferredTime", time)}
                    key={time}
                  >
                    <span>
                      {quoteData.preferredTime === time ? <CheckIcon /> : ""}
                    </span>

                    {time}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="quote-step">
            <div className="quote-step-heading">
              <span>04</span>

              <div>
                <h3>Comment peut-on vous recontacter ?</h3>

                <p>
                  Vous recevrez également une confirmation par e-mail après
                  l’envoi.
                </p>
              </div>
            </div>

            <div className="input-grid">
              <label className="input-field">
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

              <label className="input-field">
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

              <label className="input-field">
                <span>Adresse e-mail</span>

                <input
                  type="email"
                  value={quoteData.email}
                  onChange={(event) =>
                    updateField("email", event.target.value)
                  }
                  autoComplete="email"
                />
              </label>

              <label className="input-field">
                <span>Téléphone</span>

                <input
                  type="tel"
                  value={quoteData.phone}
                  onChange={(event) =>
                    updateField("phone", event.target.value)
                  }
                  autoComplete="tel"
                />
              </label>
            </div>

            <div className="photo-upload">
              <div className="photo-upload-copy">
                <span className="photo-upload-icon">
                  <CameraIcon />
                </span>

                <div>
                  <strong>Ajouter des photographies</strong>

                  <p>
                    Jusqu’à 5 images au format JPG, PNG ou WebP, avec une limite
                    de 4 Mo par image.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={photos.length >= 5}
              >
                Choisir des photos
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple
                onChange={handlePhotoSelection}
                hidden
              />
            </div>

            {photos.length > 0 ? (
              <div className="selected-files">
                <div className="selected-files-heading">
                  <strong>
                    {photos.length} photographie
                    {photos.length > 1 ? "s" : ""} sélectionnée
                    {photos.length > 1 ? "s" : ""}
                  </strong>

                  <span>
                    {(selectedPhotoSize / (1024 * 1024)).toFixed(1)} Mo
                  </span>
                </div>

                {photos.map((photo, index) => (
                  <div className="selected-file" key={`${photo.name}-${index}`}>
                    <span>{photo.name}</span>

                    <button
                      type="button"
                      onClick={() => removePhoto(index)}
                      aria-label={`Retirer ${photo.name}`}
                    >
                      Retirer
                    </button>
                  </div>
                ))}
              </div>
            ) : null}

            <label className="honeypot-field" aria-hidden="true">
              Site internet de l’entreprise
              <input
                type="text"
                value={quoteData.companyWebsite}
                onChange={(event) =>
                  updateField("companyWebsite", event.target.value)
                }
                tabIndex={-1}
                autoComplete="off"
              />
            </label>

            <label className="consent-field">
              <input
                type="checkbox"
                checked={quoteData.consent}
                onChange={(event) =>
                  updateField("consent", event.target.checked)
                }
              />

              <span>
                J’autorise Sanitaire 67 à utiliser ces informations uniquement
                pour traiter cette demande et me recontacter.
              </span>
            </label>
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
            <button
              type="button"
              className="button button-copper"
              onClick={goToNextStep}
            >
              Continuer
              <ArrowIcon />
            </button>
          ) : (
            <button
              type="submit"
              className="button button-copper"
              disabled={submissionStatus === "sending"}
            >
              {submissionStatus === "sending"
                ? "Envoi en cours…"
                : "Envoyer ma demande"}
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
    <main className="sanitaire-site">
      <div className="demo-note">
        Concept de site non officiel créé à titre de démonstration pour
        Sanitaire 67.
      </div>

      <SiteHeader />

      <section className="hero" id="accueil">
        <div className="hero-pipe hero-pipe-one" aria-hidden="true" />
        <div className="hero-pipe hero-pipe-two" aria-hidden="true" />

        <div className="page-shell hero-layout">
          <div className="hero-copy">
            <p className="section-kicker">
              Plomberie · dépannage · Strasbourg
            </p>

            <h1>
              Quand ça fuit, bloque ou casse, vous voulez une réponse{" "}
              <span>rapide.</span>
            </h1>

            <p className="hero-description">
              Recherche de fuite, débouchage, réparation et installation
              sanitaire à Illkirch-Graffenstaden, Strasbourg et dans les
              environs.
            </p>

            <div className="hero-actions">
              <a className="button button-copper" href={`tel:${PHONE_LINK}`}>
                <PhoneIcon />
                Appeler maintenant
              </a>

              <a className="button button-outline" href="#devis">
                Demander un devis
                <ArrowIcon />
              </a>
            </div>

            <div className="hero-proof">
              <div>
                <strong>4,9/5</strong>
                <span>349 avis Google</span>
              </div>

              <div>
                <strong>24h/24</strong>
                <span>Disponibilité indiquée</span>
              </div>

              <div>
                <strong>Illkirch</strong>
                <span>Bas-Rhin</span>
              </div>
            </div>
          </div>

          <div className="hero-status">
            <span className="hero-status-number">67</span>

            <div className="hero-status-content">
              <p>Intervention plomberie</p>

              <h2>Un problème clairement identifié. Une solution adaptée.</h2>

              <ul>
                <li>
                  <CheckIcon />
                  Fuites et canalisations
                </li>

                <li>
                  <CheckIcon />
                  Toilettes, douches et robinets
                </li>

                <li>
                  <CheckIcon />
                  Chauffe-eau et tuyauterie
                </li>
              </ul>

              <a href="#services">
                Explorer les services
                <ArrowIcon />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="service-section" id="services">
        <div className="page-shell">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Services</p>

              <h2>
                Du dépannage urgent à l’installation complète des équipements.
              </h2>
            </div>

            <p>
              Une offre organisée autour des problèmes que les particuliers,
              professionnels et copropriétés rencontrent réellement.
            </p>
          </div>

          <div className="service-directory">
            {serviceGroups.map((group) => (
              <article className="service-group" key={group.number}>
                <div className="service-group-heading">
                  <span>{group.number}</span>

                  <div>
                    <h3>{group.title}</h3>
                    <p>{group.description}</p>
                  </div>
                </div>

                <ul>
                  {group.services.map((service) => (
                    <li key={service}>
                      <span />
                      {service}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="reviews-section" id="avis">
        <div className="page-shell">
          <div className="section-heading section-heading-light">
            <div>
              <p className="section-kicker">Réputation</p>

              <h2>Des centaines de clients racontent déjà la qualité du travail.</h2>
            </div>

            <p>
              Les avis complets restent consultables sur Google. Les extraits
              présentés ici sont attribués à leurs auteurs.
            </p>
          </div>

          <ReviewCarousel />
        </div>
      </section>

      <section className="gallery-section" id="realisations">
        <div className="page-shell">
          <PlaceholderGallery />
        </div>
      </section>

      <section className="quote-section" id="devis">
        <div className="page-shell">
          <QuoteWorkflow />
        </div>
      </section>

      <section className="final-contact">
        <div className="page-shell final-contact-layout">
          <div>
            <p className="section-kicker">Besoin d’une intervention ?</p>

            <h2>Ne laissez pas un problème de plomberie s’aggraver.</h2>
          </div>

          <div className="final-contact-actions">
            <a className="button button-copper" href={`tel:${PHONE_LINK}`}>
              <PhoneIcon />
              {PHONE_DISPLAY}
            </a>

            <a className="button button-outline" href="#devis">
              Décrire mon besoin
              <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
