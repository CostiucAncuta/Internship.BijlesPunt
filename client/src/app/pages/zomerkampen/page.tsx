"use client";

import { useState } from "react";
import styles from "./page.module.scss";

export default function Zomerkampen() {
  const [formData, setFormData] = useState({
    selectedPeriod: "",
    firstName: "",
    lastName: "",
    OuderFirstName: "",
    OuderLastName: "",
    email: "",
    phoneNumber: "",
    street: "",
    houseNumber: "",
    bus: "",
    postalCode: "",
    city: "",
    dropOffBefore9: false,
    pickUpAfter16: false,
    notes: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const newValue =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : value;

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));
  };

  const handlePeriodChange = (period: string) => {
    setFormData((prev) => ({
      ...prev,
      selectedPeriod: period,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitting data:", formData);
  };

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles["container-content"]}>
          <h1 className={styles["container-content__heading"]}>Zomerkampen</h1>
          <h2 className={styles["registration-form__heading"]}>
            Verkenningskamp voor jonge makers
          </h2>
          <div className={styles["period-selection"]}>
            <p className={styles["period-selection__label"]}>
              Selecteer periode
            </p>
            <div className={styles["period-selection__options"]}>
              <label className={styles["period-option"]}>
                <input
                  type="radio"
                  name="period"
                  value="01/07/2025-04/07/2025"
                  checked={formData.selectedPeriod === "01/07/2025-04/07/2025"}
                  onChange={(e) => handlePeriodChange(e.target.value)}
                />
                <span className={styles["period-text"]}>
                  01/07/2025 - 04/07/2025 (156 €)
                </span>
              </label>
              <label className={styles["period-option"]}>
                <input
                  type="radio"
                  name="period"
                  value="07/07/2025-11/07/2025"
                  checked={formData.selectedPeriod === "07/07/2025-11/07/2025"}
                  onChange={(e) => handlePeriodChange(e.target.value)}
                />
                <span className={styles["period-text"]}>
                  07/07/2025 - 11/07/2025 (195 €)
                </span>
              </label>
            </div>
          </div>
          <form className={styles.form} onSubmit={handleSubmit}>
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
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder="Voornaam"
                    required
                  />
                  <input
                    className={styles["form__name--input"]}
                    id="naam"
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder="Achternaam"
                    required
                  />
                </div>
              </div>

              <div className={styles["registration-form__contact"]}>
                <div className={styles["registration-form__contact-content"]}>
                  <h3 className={styles["registration-form__subheading"]}>
                    Contactgegevens
                  </h3>
                  <div className={styles["registration-form__contact-details"]}>
                    <div className={styles["form__name"]}>
                      <label
                        htmlFor="ouderVoornaam"
                        className={styles["form__name--label"]}
                      >
                        Naam ouder of voogd{" "}
                        <span className={styles["form__name--required"]}>
                          *
                        </span>
                      </label>
                      <div className={styles["form__name--inputs"]}>
                        <input
                          className={styles["form__name--input"]}
                          id="ouderVoornaam"
                          type="text"
                          name="OuderFirstName"
                          value={formData.OuderFirstName}
                          onChange={handleInputChange}
                          placeholder="Voornaam"
                          required
                        />
                        <input
                          className={styles["form__name--input"]}
                          id="ouderNaam"
                          type="text"
                          name="OuderLastName"
                          value={formData.OuderLastName}
                          onChange={handleInputChange}
                          placeholder="Achternaam"
                          required
                        />
                      </div>
                    </div>
                    <div
                      className={styles["registration-form__contact-details"]}
                    >
                      <div className={styles["registration-form__field"]}>
                        <label
                          className={styles["registration-form__label"]}
                          htmlFor="email"
                        >
                          E-mail
                        </label>
                        <input
                          className={styles["registration-form__input"]}
                          id="email"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="Uw email"
                        />
                      </div>

                      <div className={styles["registration-form__field"]}>
                        <label
                          className={styles["registration-form__label"]}
                          htmlFor="phone"
                        >
                          Telefoonnummer:
                        </label>
                        <input
                          className={styles["registration-form__input"]}
                          id="phone"
                          type="tel"
                          name="phoneNumber"
                          value={formData.phoneNumber}
                          onChange={handleInputChange}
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
                          value={formData.postalCode}
                          onChange={handleInputChange}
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
                          value={formData.city}
                          onChange={handleInputChange}
                          placeholder="bijv. Brussel"
                        />
                      </div>

                      <div className={styles["street-row"]}>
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
                            value={formData.street}
                            onChange={handleInputChange}
                            placeholder="bijv. Grotestraat"
                          />
                        </div>

                        <div className={styles["house-number-bus-container"]}>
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
                              value={formData.houseNumber}
                              onChange={handleInputChange}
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
                              value={formData.bus}
                              onChange={handleInputChange}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={styles.form__checkboxes}>
                  <p>Voor- en naopvang*</p>
                  <div className={styles["checkbox-group"]}>
                    <label>
                      <input
                        type="checkbox"
                        name="dropOffBefore9"
                        checked={formData.dropOffBefore9}
                        onChange={handleInputChange}
                      />
                      Kind afzetten voor 09:00
                    </label>
                  </div>
                  <div className={styles["checkbox-group"]}>
                    <label>
                      <input
                        type="checkbox"
                        name="pickUpAfter16"
                        checked={formData.pickUpAfter16}
                        onChange={handleInputChange}
                      />
                      Kind ophalen na 16:00
                    </label>
                    <p>
                      *Vink aan wanneer u minstens éénmaal gebruik wil maken van
                      voor- en / of naopvang.
                    </p>
                  </div>
                </div>

                <div className={styles.form__field}>
                  <label className={styles["form__field-label"]}>
                    Vragen en opmerkingen
                  </label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    className={styles.form__textarea}
                  />
                </div>
              </div>
            </div>
            <div className={styles["registration-form__button-wrapper"]}>
              <button
                className={styles["registration-form__button"]}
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
