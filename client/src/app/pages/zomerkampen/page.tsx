import { useState, useRef, useEffect } from "react";
import styles from "./page.module.scss";

export default function AskLessons() {
  const birthdateRef = useRef(null);
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles["container-content"]}>
          <h1 className={styles["container-content__heading"]}>Zomerkampen</h1>
          <form className={styles.form}>
            <div className={styles["form__wrapper"]}>
              <div className={styles["form__name"]}>
                <label
                  htmlFor="voornaam"
                  className={styles["form__name--label"]}
                >
                  Naam kind{" "}
                  <span className={styles["form__name--required"]}>*</span>
                </label>
                <div className={styles["form__name--inputs"]}>
                  <input
                    className={styles["form__name--input"]}
                    id="voornaam"
                    type="text"
                    name="firstName"
                    placeholder="Voornaam"
                    required
                  />
                  <input
                    className={styles["form__name--input"]}
                    id="naam"
                    type="text"
                    name="lastName"
                    placeholder="Achternaam"
                    required
                  />
                </div>
              </div>

              <div className={styles["form__name"]}>
                <label
                  htmlFor="voornaam"
                  className={styles["form__name--label"]}
                >
                  Naam ouder of voogd{" "}
                  <span className={styles["form__name--required"]}>*</span>
                </label>
                <div className={styles["form__name--inputs"]}>
                  <input
                    className={styles["form__name--input"]}
                    id="voornaam"
                    type="text"
                    name="firstName"
                    placeholder="Voornaam"
                    required
                  />
                  <input
                    className={styles["form__name--input"]}
                    id="naam"
                    type="text"
                    name="lastName"
                    placeholder="Achternaam"
                    required
                  />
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
                        E-mailadres van de student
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
                      />
                    </div>
                  </div>
                  <h3 className={styles["registration-form__subheading"]}>
                    Adres
                  </h3>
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
              </div>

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
              ></textarea>
            </div>
            <div className={styles["contact-page__button-wrapper"]}>
              <button
                className={styles["contact-page____button"]}
                type="submit"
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
