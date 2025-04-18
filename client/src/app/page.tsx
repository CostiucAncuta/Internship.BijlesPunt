"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import styles from "./page.module.scss";
import { useState } from "react";
import { contactUsForm } from "./api/inquireForms";

export default function Home() {
  const router = useRouter();

  const handleAskLessons = () => {
    router.push("/pages/AskLessons");
  };

  const handleAdmin = () => {
    router.push("/pages/adminPage");
  };

  const location = "/images/logo_location.png";
  const flexible = "/images/flexible.png";
  const quality = "/images/quality.png";

  const [errors, setErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    subject: "",
    message: "",
  });

  const [showModal, setShowModal] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    // Validar campos obligatorios
    if (!formData.firstName) {
      newErrors.firstName = "Voornaam is verplicht.";
    }
    if (!formData.lastName) {
      newErrors.lastName = "Naam is verplicht.";
    }
    if (!formData.email) newErrors.email = "Email is verplicht.";

    if (
      formData.email &&
      !/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(formData.email)
    ) {
      newErrors.email = "Ongeldig e-mailadres.";
    }

    if (!formData.phoneNumber) {
      newErrors.phoneNumber =
        "Het telefoonnummer moet tussen de 8 en 15 cijfers bevatten";
    }

    if (!formData.subject) {
      newErrors.subject = "Onderwerp is verplicht.";
    }

    if (!formData.message) {
      newErrors.message = "Bericht is verplicht.";
    }

    return newErrors;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    let updatedValue = value;

    if (name === "phoneNumber") {
      updatedValue = value.replace(/[^0-9+]/g, ""); // Allow only digits and "+"
      if (updatedValue.length > 15) return;
    }

    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: updatedValue,
    }));

    setErrors((prevErrors) => {
      const newErrors = { ...prevErrors };
      if (value.trim() !== "") {
        delete newErrors[name];
      }
      return newErrors;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors = validate();

    if (Object.keys(newErrors).length > 0) {
      console.log(newErrors);
      setErrors(newErrors);

      return;
    }

    try {
      const result = await contactUsForm(formData);
      console.log("Form submitted successfully:", result);

      // alert("Bericht verzonden.");
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        subject: "",
        message: "",
      });

      setShowModal(true);
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  return (
    <div className={styles.page}>
      <section className={styles["title-page"]}>
        <h1 className={styles["title-page__heading"]}>BijlesPunt</h1>
        <p className={styles["title-page__moto"]}>
          Samen leren, samen groeien!
        </p>
        <a
          href="#"
          className={styles["title-page__link"]}
          onClick={(e) => {
            e.preventDefault();
            handleAskLessons();
          }}
        >
          Bijles Aanvragen
        </a>
      </section>
      <section className={styles["description-page"]}>
        <div className={styles["description-page__heading"]}>
          <h2>Ons doel? Jouw krachten laten schitteren!</h2>
        </div>
        <div className={styles["description-page__content"]}>
          <div className={styles["description-page__item"]}>
            <Image
              className={styles["description-page__image"]}
              src={location}
              alt="location icon"
              width={180}
              height={180}
            />
            <h3 className={styles["description-page__subheading"]}>
              Regio Brasschaat
            </h3>
            <p className={styles["description-page__text"]}>
              Elke school heeft haar eigen DNA. Onze focus? Leerlingen van
              scholen in Brasschaat en omgeving ondersteunen.
            </p>
          </div>
          <div className={styles["description-page__item"]}>
            <Image
              className={styles["description-page__image"]}
              src={flexible}
              alt="three colorful curvy lines"
              width={180}
              height={180}
            />
            <h3 className={styles["description-page__subheading"]}>Flexibel</h3>
            <p className={styles["description-page__text"]}>
              Heb je een vraag, zoek je langdurige begeleiding of wil je je
              voorbereiden op examens, toelatingsproeven of examencommissie?
            </p>
          </div>
          <div className={styles["description-page__item"]}>
            <Image
              className={styles["description-page__image"]}
              src={quality}
              alt="quality check sign"
              width={180}
              height={180}
            />
            <h3 className={styles["description-page__subheading"]}>
              Kwaliteit
            </h3>
            <p className={styles["description-page__text--kwaliteit"]}>
              Onze coaches worden zorgvuldig geselecteerd en blijven onder
              voortdurende begeleiding.
            </p>
          </div>
        </div>
      </section>
      <section className={styles["contact-page"]}>
        <div className={styles["contact-page__info"]}>
          <h2 className={styles["contact-page__info--heading"]}>Contact</h2>
          <div className={styles["contact-page__info--container"]}>
            <h3 className={styles["contact-page__info--subheading"]}>
              Kantoren
            </h3>
            <p className={styles["contact-page__info--text"]}>
              Isenbaertlei 38, 2930 Brasschaat (enkel op afspraak)
            </p>
            <p className={styles["contact-page__info--text"]}>
              Bredabaan 364, 2930 Brasschaat (open vanaf 1 september 2025)
            </p>
          </div>
          <div className={styles["contact-page__info--container"]}>
            <h3 className={styles["contact-page__info--subheading"]}>Email</h3>
            <a
              href="#"
              className={styles["contact-page__info--link"]}
              onClick={(e) => {
                e.preventDefault();
                handleAdmin();
              }}
            >
              info@bijlespunt.be
            </a>
          </div>
        </div>
        <div className={styles["contact-page__form"]}>
          <form
            className={styles["contact-page__form--container"]}
            onSubmit={handleSubmit}
          >
            <h3 className={styles["contact-page__form--heading"]}>
              Contacteer ons
            </h3>
            <div className={styles["contact-page__form--content"]}>
              <div className={styles["contact-page__form--name"]}>
                <div className={styles["input-wrapper"]}>
                  <input
                    className={styles["contact-page__form--input"]}
                    id="voornaam"
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder="Voornaam"
                  />
                  {errors.firstName && (
                    <p className={styles["no-access"]}>{errors.firstName}</p>
                  )}
                </div>
                <div className={styles["input-wrapper"]}>
                  <input
                    className={styles["contact-page__form--input"]}
                    id="naam"
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder="Naam"
                  />
                  {errors.lastName && (
                    <p className={styles["no-access"]}>{errors.lastName}</p>
                  )}
                </div>
              </div>
              <input
                className={styles["contact-page__form--input"]}
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Uw email"
              />
              {errors.email && (
                <p className={styles["no-access"]}>{errors.email}</p>
              )}
              <input
                className={styles["contact-page__form--input"]}
                id="phoneNumber"
                type="text"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                placeholder="Uw telefoonnummer"
              />
              {errors.phoneNumber && (
                <p className={styles["no-access"]}>{errors.phoneNumber}</p>
              )}
              <input
                className={styles["contact-page__form--input"]}
                id="subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="Onderwerp"
              />
              {errors.subject && (
                <p className={styles["no-access"]}>{errors.subject}</p>
              )}
              <textarea
                className={styles["contact-page__form--textarea"]}
                id="messages"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Uw bericht"
              ></textarea>
              {errors.message && (
                <p className={styles["no-access"]}>{errors.message}</p>
              )}
            </div>
            <div className={styles["contact-page__button-wrapper"]}>
              <button
                className={styles["contact-page____button"]}
                type="submit"
              >
                Verstuur Bericht
              </button>
            </div>
          </form>
        </div>
      </section>
      {showModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <h3>Bedankt voor je bericht!</h3>
            <p>We nemen zo snel mogelijk contact met je op.</p>
            <button
              className={styles.modalButton}
              onClick={() => setShowModal(false)}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
