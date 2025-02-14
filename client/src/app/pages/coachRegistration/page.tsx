"use client";

import { useState, useRef, useEffect } from "react";
import styles from "./page.module.scss";

export default function CoachRegistration() {
  const birthdateRef = useRef(null);

  useEffect(() => {
    if (birthdateRef.current) {
      const today = new Date().toISOString().split("T")[0];
      birthdateRef.current.max = today;
    }
  }, []);

  return (
    <div className={styles.page}>
      <form className={styles["registration-form"]}>
        <div className={styles["registration-form__left-side"]}>
          <h2 className={styles["registration-form__heading"]}>
            Persoonlijke gegevens
          </h2>
          <div className={styles["registration-form__left-content"]}>
            <div className={styles["registration-form__field"]}>
              <label
                className={styles["registration-form__label"]}
                htmlFor="voornaam"
              >
                Voornaam
              </label>
              <input
                className={styles["registration-form__input"]}
                id="voornaam"
                type="text"
                name="firstName"
                placeholder="Voornaam van de coach"
                required
              />
            </div>
            <div className={styles["registration-form__field"]}>
              <label
                className={styles["registration-form__label"]}
                htmlFor="naam"
              >
                Naam
              </label>
              <input
                className={styles["registration-form__input"]}
                id="naam"
                type="text"
                name="lastName"
                placeholder="Naam van de coach"
                required
              />
            </div>
            <div className={styles["registration-form__field"]}>
              <label
                className={styles["registration-form__label"]}
                htmlFor="geboortedatum"
              >
                Geboortedatum
              </label>
              <input
                className={styles["registration-form__input"]}
                id="geboortedatum"
                type="date"
                name="birthDate"
                ref={birthdateRef}
                required
              />
            </div>
            <div className={styles["registration-form__field"]}>
              <label
                className={styles["registration-form__label"]}
                htmlFor="school"
              >
                Rijksregisternummer
              </label>
              <input
                className={styles["registration-form__input"]}
                id="school"
                type="text"
                name="school"
                placeholder="Vul het rijksregisternummer in"
                required
              />
            </div>
            <div className={styles["registration-form__field"]}>
              <label
                className={styles["registration-form__label"]}
                htmlFor="vakkenlijst"
              >
                Vakkenlijst
              </label>
              {/* <input
                className={styles["registration-form__input"]}
                id="studiejaar"
                type="text"
                name="studyYear"
                required
              /> */}
              <select
                id="vakkenlijst"
                className={styles["registration-form__input"]}
              >
                <option value="Alle niveaus">--Kies één optie--</option>
                <option value="Wiskunde">Wiskunde</option>
                <option value="Fysica">Fysica</option>
                <option value="Chemie">Chemie</option>
                <option value="Informatica / ICT">Informatica / ICT</option>
                <option value="Economie">Economie</option>
                <option value="Nederlands">Nederlands</option>
              </select>
            </div>
            <div className={styles["registration-form__field"]}>
              <label
                className={styles["registration-form__label"]}
                htmlFor="studiegebied"
              >
                Onderwijsniveau
              </label>
              {/* <input
                className={styles["registration-form__input"]}
                id="studiegebied"
                type="text"
                name="studyField"
                required
              /> */}
              <select
                id="studiegebied"
                className={styles["registration-form__input"]}
              >
                <option value="Alle niveaus">--Kies één optie--</option>
                <option value="Alle niveaus">Alle niveaus</option>
                <option value="Lager: alle jaren">Lager: alle jaren</option>
                <option value="Middelbaar: alle jaren">
                  Middelbaar: alle jaren
                </option>
                <option value="Lager: 1ste en 2de leerjaar">
                  Lager: 1ste en 2de leerjaar
                </option>
                <option value="Lager: 3de en 4de leerjaar">
                  Lager: 3de en 4de leerjaar
                </option>
                <option value="Lager: 5de en 6de leerjaar">
                  Lager: 5de en 6de leerjaar
                </option>
              </select>
            </div>
            <div className={styles["registration-form__textarea"]}>
              <label
                className={styles["registration-form__label"]}
                htmlFor="notities"
              >
                Notities
              </label>
              <textarea
                className={styles["registration-form__input"]}
                id="notities"
                placeholder="Als u nog iets wilt toevoegen..."
              ></textarea>
            </div>
          </div>
        </div>
        <div className={styles["registration-form__right-side"]}>
          <div className={styles["registration-form__right-content"]}>
            <h2 className={styles["registration-form__heading"]}>
              Contactgegevens
            </h2>
            <div className={styles["registration-form__contact"]}>
              <div className={styles["registration-form__field"]}>
                <label
                  className={styles["registration-form__label"]}
                  htmlFor="email"
                >
                  E-mailadres van de coach
                </label>
                <input
                  className={styles["registration-form__input"]}
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Uw email"
                />
              </div>
              <div className={styles["registration-form__field"]}>
                <label
                  htmlFor="phone"
                  className={styles["registration-form__label"]}
                >
                  Telefoonnummer:
                </label>
                <input
                  className={styles["registration-form__input"]}
                  type="tel"
                  id="phone"
                  name="phoneNumber"
                  placeholder="+(landcode) XXX XXX XXX"
                  pattern="^\+[0-9]{1,3}[0-9]{3}[0-9]{3}[0-9]{3}$"
                  title="Voer het nummer in het formaat + (landcode) XXX XXX XXX in"
                />
              </div>
            </div>
            <h3 className={styles["registration-form__subheading"]}>Adres</h3>
            <div className={styles["registration-form__address"]}>
              <div className={styles["registration-form__field"]}>
                <label
                  className={styles["registration-form__label"]}
                  htmlFor="postcode"
                >
                  Postcode
                </label>
                <input
                  className={styles["registration-form__input"]}
                  id="postcode"
                  type="text"
                  placeholder="Postcode"
                  name="postalCode"
                  required
                />
              </div>
              <div className={styles["registration-form__field"]}>
                <label
                  className={styles["registration-form__label"]}
                  htmlFor="gemeente"
                >
                  Gemeente
                </label>
                <input
                  className={styles["registration-form__input"]}
                  id="gemeente"
                  type="text"
                  name="city"
                  placeholder="bijv. Brussel"
                  required
                />
              </div>
              <div className={styles["registration-form__field"]}>
                <label
                  className={styles["registration-form__label"]}
                  htmlFor="straat"
                >
                  Straat
                </label>
                <input
                  className={styles["registration-form__input"]}
                  id="straat"
                  type="text"
                  name="street"
                  placeholder="bijv. Grotestraat"
                  required
                />
              </div>
              <div className={styles["registration-form__house-flat"]}>
                <div className={styles["registration-form__field"]}>
                  <label
                    className={styles["registration-form__label"]}
                    htmlFor="huisnummer"
                  >
                    Huisnummer
                  </label>
                  <input
                    className={styles["registration-form__input"]}
                    id="huisnummer"
                    type="text"
                    placeholder="bijv. 31"
                    name="houseNumber"
                    required
                  />
                </div>
                <div className={styles["registration-form__field"]}>
                  <label
                    className={styles["registration-form__label"]}
                    htmlFor="bus"
                  >
                    Bus
                  </label>
                  <input
                    className={styles["registration-form__input"]}
                    id="bus"
                    type="text"
                    placeholder="bijv. C24"
                    name="bus"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className={styles["registration-form__button-wrapper"]}>
            <button
              className={styles["registration-form__button"]}
              type="submit"
            >
              Registreren
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
