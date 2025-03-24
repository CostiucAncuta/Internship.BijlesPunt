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

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    subject: "",
    message: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    let updatedValue = value;

    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: updatedValue,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const result = await contactUsForm(formData);
      console.log("Form submitted successfully:", result);
      // Aquí puedes hacer algo como mostrar un mensaje de éxito
    } catch (error) {
      console.error("Error submitting form:", error);
      // Aquí puedes mostrar un mensaje de error
    }
  };

  return (
    <div className={styles["page"]}>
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
              Altijd dichtbij
            </h3>
            <p className={styles["description-page__text"]}>
              Bijles aan huis of in centrum Brasschaat, op wandelafstand van
              GIB, Mater Dei en GO! Atheneum.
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
              Een vraag of iets onduidelijk? Loop na je les even binnen en we
              lossen het samen op!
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
            <p className={styles["description-page__text"]}>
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
              Kantoor
            </h3>
            <p className={styles["contact-page__info--text"]}>
              Bredabaan 364, 2930 Brasschaat
            </p>
          </div>
          <div className={styles["contact-page__info--container"]}>
            <h3 className={styles["contact-page__info--subheading"]}>
              Openingsuren
            </h3>
            <p className={styles["contact-page__info--apart-text"]}>
              <em>Eerste opening op 1 september 2025!</em>
            </p>
            <p className={styles["contact-page__info--text"]}>
              <strong>Weekdagen:</strong> van 15:00 tot 18:00 (woensdag vanaf
              12:00)
            </p>
            <p className={styles["contact-page__info--text"]}>
              <strong>Weekend:</strong> op afspraak
            </p>
            <p className={styles["contact-page__info--text"]}>
              <strong>Buiten openingsuren:</strong> op afspraak
            </p>
            <p className={styles["contact-page__info--text"]}>
              <strong>Schoolvakanties:</strong> op afspraak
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
                <input
                  className={styles["contact-page__form--input"]}
                  id="voornaam"
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  placeholder="Voornaam"
                  required
                />
                <input
                  className={styles["contact-page__form--input"]}
                  id="naam"
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  placeholder="Naam"
                  required
                />
              </div>
              <input
                className={styles["contact-page__form--input"]}
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Uw email"
                required
              />
              <input
                className={styles["contact-page__form--input"]}
                id="phoneNumber"
                type="text"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                placeholder="Uw telefoonnummer"
              />
              <input
                className={styles["contact-page__form--input"]}
                id="onderwerp"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="Onderwerp"
              />
              <textarea
                className={styles["contact-page__form--textarea"]}
                id="messages"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Uw bericht"
                required
              ></textarea>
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
    </div>
  );
}
