"use client";

import { useState } from "react";
import { submitLessonRequest } from "@/app/api/lessonRequest";
import styles from "./page.module.scss";

export default function AskLessons() {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    subject: "",
    level: "",
    email: "",
    phoneNumber: "",
    message: "",
  });

  const [showModal, setShowModal] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName) {
      newErrors.firstName = "Voornaam is verplicht.";
    }
    if (!formData.lastName) {
      newErrors.lastName = "Naam is verplicht.";
    }
    if (!formData.subject) {
      newErrors.subject = "U moet het vereiste onderwerp kiezen.";
    }
    if (!formData.level) {
      newErrors.level = "Het niveau is verplicht.";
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
      setErrors(newErrors);
      return;
    }

    // setIsLoading(true);
    try {
      const result = await submitLessonRequest(formData);
      console.log("Lesaanvraag succesvol verzonden:", result);
      // alert("Uw aanvraag is verzonden!");
      // Очистити форму, якщо треба:
      setFormData({
        firstName: "",
        lastName: "",
        subject: "",
        level: "",
        email: "",
        phoneNumber: "",
        message: "",
      });

      setShowModal(true);
    } catch (error) {
      console.error("Verzendfout:", error);
      // alert("Er is iets misgegaan bij het verzenden.");
    }
  };

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles["container-content"]}>
          <h1 className={styles["container-content__heading"]}>
            Bijles aanvragen
          </h1>
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles["form__wrapper"]}>
              <div className={styles["form__name"]}>
                <label
                  htmlFor="voornaam"
                  className={styles["form__name--label"]}
                >
                  Naam van de student{" "}
                  <span className={styles["form__name--required"]}>*</span>
                </label>
                <div className={styles["form__name--inputs"]}>
                  <input
                    className={styles["form__name--input"]}
                    id="voornaam"
                    type="text"
                    name="firstName"
                    placeholder="Voornaam student"
                    value={formData.firstName}
                    onChange={handleInputChange}
                  />
                  <input
                    className={styles["form__name--input"]}
                    id="naam"
                    type="text"
                    name="lastName"
                    placeholder="Achternaam student"
                    value={formData.lastName}
                    onChange={handleInputChange}
                  />
                </div>
                <div className={styles["form__name--errors"]}>
                  {errors.firstName && (
                    <p className={styles["no-access"]}>{errors.firstName}</p>
                  )}
                  {errors.lastName && (
                    <p className={styles["no-access"]}>{errors.lastName}</p>
                  )}
                </div>
              </div>
              <label
                htmlFor="subject"
                className={styles["container-content__form--label"]}
              >
                Wat zoek je hulp voor?{" "}
                <span className={styles["container-content__form--required"]}>
                  *
                </span>
              </label>
              <input
                className={styles["container-content__form--input"]}
                id="subject"
                type="text"
                name="subject"
                placeholder="Wiskunde"
                value={formData.subject}
                onChange={handleInputChange}
              />
              {errors.subject && (
                <p className={styles["no-access"]}>{errors.subject}</p>
              )}
              <label
                htmlFor="level"
                className={styles["container-content__form--label"]}
              >
                Niveau
              </label>
              <select
                id="level"
                name="level"
                value={formData.level}
                onChange={handleInputChange}
                className={styles["container-content__form--input"]}
              >
                <option value="default">Kies het niveau</option>
                <option value="lager">Lager</option>
                <option value="middelbaar: eerste graad">
                  Middelbaar: eerste graad
                </option>
                <option value="middelbaar: tweede graad">
                  Middelbaar: tweede graad
                </option>
                <option value="middelbaar: derde graad">
                  Middelbaar: derde graad
                </option>
                <option value="examencommissie">Examencommissie</option>
                <option value="bachelor">Hoger onderwijs: bachelor</option>
                <option value="master">Hoger onderwijs: master</option>
                <option value="andere">Andere</option>
              </select>
              {errors.level && (
                <p className={styles["no-access"]}>{errors.level}</p>
              )}
              <label
                htmlFor="email"
                className={styles["container-content__form--label"]}
              >
                Email van de contactpersoon{" "}
                <span className={styles["container-content__form--required"]}>
                  *
                </span>
              </label>
              <input
                className={styles["container-content__form--input"]}
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
              />
              {errors.email && (
                <p className={styles["no-access"]}>{errors.email}</p>
              )}
              <label
                htmlFor="phoneNumber"
                className={styles["container-content__form--label"]}
              >
                Telefoonnummer{" "}
                <span className={styles["container-content__form--required"]}>
                  *
                </span>
              </label>
              <input
                className={styles["container-content__form--input"]}
                id="phoneNumber"
                type="tel"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleInputChange}
              />
              {errors.phoneNumber && (
                <p className={styles["no-access"]}>{errors.phoneNumber}</p>
              )}
              <label
                htmlFor="message"
                className={styles["container-content__form--label"]}
              >
                Extra info
              </label>
              <textarea
                className={styles["container-content__form--textarea"]}
                id="message"
                placeholder="Uw bericht"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
              ></textarea>
              {errors.message && (
                <p className={styles["no-access"]}>{errors.message}</p>
              )}
            </div>
            <div className={styles["contact-page__button-wrapper"]}>
              <button
                type="submit"
                className={styles["contact-page____button"]}
              >
                Indienen
              </button>
            </div>
          </form>
        </div>
      </div>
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
    </main>
  );
}
