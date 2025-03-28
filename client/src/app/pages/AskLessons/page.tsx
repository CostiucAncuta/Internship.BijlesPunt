"use client";

import { useState } from "react";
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

    if (formData.phoneNumber && !/^\+?\d{8,15}$/.test(formData.phoneNumber)) {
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

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles["container-content"]}>
          <h1 className={styles["container-content__heading"]}>
            Bijles aanvragen
          </h1>
          <form className={styles.form}>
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
                  {errors.firstName && (
                    <p className={styles["no-access"]}>{errors.firstName}</p>
                  )}
                  {errors.lastName && (
                    <p className={styles["no-access"]}>{errors.lastName}</p>
                  )}
                </div>
              </div>
              <label
                htmlFor="reason"
                className={styles["container-content__form--label"]}
              >
                Wat zoek je hulp voor?{" "}
                <span className={styles["container-content__form--required"]}>
                  *
                </span>
              </label>
              <input
                className={styles["container-content__form--input"]}
                id="reason"
                type="text"
                name="reason"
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
                name="options"
                className={styles["container-content__form--input"]}
              >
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
                htmlFor="phone-number"
                className={styles["container-content__form--label"]}
              >
                Telefoonnummer{" "}
                <span className={styles["container-content__form--required"]}>
                  *
                </span>
              </label>
              <input
                className={styles["container-content__form--input"]}
                id="phone-number"
                type="tel"
                name="phone-number"
                value={formData.phoneNumber}
                onChange={handleInputChange}
              />
              {errors.phone && (
                <p className={styles["no-access"]}>{errors.phoneNumber}</p>
              )}
              <label
                htmlFor="notities"
                className={styles["container-content__form--label"]}
              >
                Extra info
              </label>
              <textarea
                className={styles["container-content__form--textarea"]}
                id="notities"
                placeholder="Uw bericht"
                name="notes"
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
    </main>
  );
}
