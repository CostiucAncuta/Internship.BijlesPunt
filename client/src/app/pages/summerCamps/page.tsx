"use client";

import { useRef } from "react";
import { Toaster } from "react-hot-toast";
import toast from "react-hot-toast";
import styles from "./page.module.scss";
import Image from "next/image";
import { summerCampsForm } from "../../api/summerCampsApi";
import { useSummerCampValidation } from "../../hooks/useSummerCampValidation";

export default function Zomerkampen() {
  const {
    formData,
    errors,
    handleInputChange,
    handlePeriodChange,
    validateOnSubmit,
    resetForm,
  } = useSummerCampValidation();

  const registrationFormRef = useRef<HTMLDivElement>(null);

  const scrollToRegistration = () => {
    registrationFormRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const isValid = validateOnSubmit();

    if (!isValid) {
      return;
    }

    try {
      await summerCampsForm(formData);
      toast.success(
        `Je boeking is bevestigd! Een bevestigingsmail is verzonden naar ${formData.email}.`,
        {
          duration: 4000,
          position: "center",
          className: `${styles["toast-notification"]} ${styles["toast-notification--success"]}`,
          icon: "🎉",
        }
      );
      resetForm();
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("Er is iets misgegaan. Probeer het later opnieuw.", {
        duration: 4000,
        position: "center",
        className: `${styles["toast-notification"]} ${styles["toast-notification--error"]}`,
      });
    }
  };

  return (
    <main className={styles.page}>
      <Toaster
        containerStyle={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />
      <div className={styles.banner}>
        <h1>
          <span className={styles.orange}>MAKERS</span> ZOMERKAMP
        </h1>
        <h2 className={styles.orange}>Verkenningskamp voor jonge makers</h2>
        <p>
          3D printen, programmeren,
          <br />
          snijplotten, elektronische circuits bouwen
          <br />
          en meer!
        </p>
        <button
          type="button"
          className={styles["banner-button"]}
          onClick={scrollToRegistration}
        >
          Inschrijven
        </button>
      </div>
      <div className={styles.container}>
        <div className={styles["container-content"]}>
          {/* <h1 className={styles["container-content__heading"]}>Zomerkampen</h1> */}
          <div className={styles["camp-description"]}>
            <h4 className={styles["camp-description__main"]}>
              Heeft jouw zoon of dochter een onuitputtelijke experimenteer- en
              maakdrang? Dan is dit zomerkamp de perfecte oplossing!
            </h4>

            <div className={styles["camp-description__columns"]}>
              <div className={styles["description-with-image"]}>
                <div
                  className={`${styles["description-column"]} ${styles["what-we-do"]}`}
                >
                  <h3>Wat gaan we doen?</h3>
                  <div className={styles["what-we-do__content"]}>
                    <div className={styles["what-we-do__first-paragraph"]}>
                      <p>
                        De kinderen worden meegenomen in de wereld van de
                        maaktechnologie. Op maat van hun leeftijd, gaan we aan
                        de slag met 3D tekenen, scannen en printen,
                        elektriciteit, programmeren, snijplotten enz.
                      </p>
                    </div>
                    <div className={styles["camp-image"]}>
                      <Image
                        src="/images/zomerkampPic.png"
                        alt="Kinderen aan het experimenteren tijdens zomerkamp"
                        width={400}
                        height={300}
                        objectFit="cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles["description__columns-bottom"]}>
                <p>
                  Dit verkenningskamp is ideaal om te proeven van een aantal
                  maakconcepten, met als belangrijkste doel de deelnemers te
                  inspireren. Tijdens dit creatieve kamp komen, naast de hardere
                  STEM-wetenschappen, belangrijke zachte vaardigheden aan bod.
                  Kinderen leren samen te werken, elkaar te helpen, ideeën te
                  presenteren en rekening te houden met elkaars interesses en
                  talenten.
                </p>
                <p>
                  Kortom, dit kamp biedt een ideale basis voor toekomstige
                  wetenschappers en ondernemers!
                </p>
              </div>

              <div className={styles["description-button-wrapper"]}>
                <button
                  type="button"
                  className={styles["description-button-wrapper__button"]}
                  onClick={scrollToRegistration}
                >
                  Inschrijven
                </button>
              </div>

              <div className={styles["camp-description__bottom-columns"]}>
                <div className={styles["description-column"]}>
                  <h3>Dagplanning</h3>
                  <div className={styles["schedule"]}>
                    <div className={styles["schedule-item"]}>
                      <span>08h00 - 09h00</span>
                      <span>vooropvang (*)</span>
                    </div>
                    <div className={styles["schedule-item"]}>
                      <span>09h00 - 09h30</span>
                      <span>onthaal</span>
                    </div>
                    <div className={styles["schedule-item"]}>
                      <span>09h30 - 10h30</span>
                      <span>leren van een nieuwe concept</span>
                    </div>
                    <div className={styles["schedule-item"]}>
                      <span>10h30 - 10h50</span>
                      <span>snackpauze</span>
                    </div>
                    <div className={styles["schedule-item"]}>
                      <span>10h50 - 12h00</span>
                      <span>experimenteren nieuwe concept</span>
                    </div>
                    <div className={styles["schedule-item"]}>
                      <span>12h00 - 13h00</span>
                      <span>middagpauze</span>
                    </div>
                    <div className={styles["schedule-item"]}>
                      <span>13h00 - 14h40</span>
                      <span>werken aan dagproject</span>
                    </div>
                    <div className={styles["schedule-item"]}>
                      <span>14h40 - 15h00</span>
                      <span>snackpauze</span>
                    </div>
                    <div className={styles["schedule-item"]}>
                      <span>15h00 - 15h40</span>
                      <span>afwerken dagproject</span>
                    </div>
                    <div className={styles["schedule-item"]}>
                      <span>15h40 - 16h00</span>
                      <span>afsluiten dag</span>
                    </div>
                    <div className={styles["schedule-item"]}>
                      <span>16h00 - 18h00</span>
                      <span>naopvang (*)</span>
                    </div>
                  </div>
                  <p className={styles["schedule-note"]}>
                    (*) er zijn geen activiteiten voorzien tijdens voor- en
                    naopvang
                  </p>
                </div>

                <div className={styles["description-column"]}>
                  <h3>Praktisch</h3>
                  <div className={styles["practical-info"]}>
                    <div className={styles["practical-info__column"]}>
                      <div className={styles["info-item"]}>
                        <strong>Data</strong>
                        <div className={styles["info-content"]}>
                          <p>di 1 juli 2025 - vr 4 juli 2025</p>
                          <p>ma 7 juli 2025 - vr 11 juli 2025</p>
                        </div>
                      </div>
                    </div>
                    <div className={styles["info-item"]}>
                      <strong>Uren</strong>
                      <div className={styles["info-content"]}>
                        <p>9h - 16h</p>
                        <p>vooropvang vanaf 8h</p>
                        <p>naopvang tot 18h</p>
                      </div>
                    </div>
                    <div className={styles["info-item"]}>
                      <strong>Locatie</strong>
                      <div className={styles["info-content"]}>
                        <p>Bredabaan 364</p>
                        <p>2930 Brasschaat</p>
                      </div>
                    </div>
                    <div className={styles["info-item"]}>
                      <strong>Leeftijd</strong>
                      <div className={styles["info-content"]}>
                        <p>10 tot 14 jaar</p>
                      </div>
                    </div>
                    <div className={styles["info-item"]}>
                      <strong>Prijs</strong>
                      <div className={styles["info-content"]}>
                        <p>156 € (4 dagen)</p>
                        <p>195 € (5 dagen)</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div ref={registrationFormRef}>
            <h2 className={styles["registration-form__heading"]}>
              <strong>Inschrijven</strong>
            </h2>
            <div className={styles["period-selection"]}>
              <h3 className={styles["period-selection__label"]}>
                Selecteer periode
              </h3>
              <div className={styles["period-selection__options"]}>
                <label className={styles["period-option"]}>
                  <input
                    type="radio"
                    name="period"
                    value="01/07/2025-04/07/2025"
                    checked={
                      formData.selectedPeriod === "01/07/2025-04/07/2025"
                    }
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
                    checked={
                      formData.selectedPeriod === "07/07/2025-11/07/2025"
                    }
                    onChange={(e) => handlePeriodChange(e.target.value)}
                  />
                  <span className={styles["period-text"]}>
                    07/07/2025 - 11/07/2025 (195 €)
                  </span>
                </label>
              </div>
              {errors.selectedPeriod && (
                <p className={styles["error-message"]}>
                  {errors.selectedPeriod}
                </p>
              )}
            </div>
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles["form__wrapper"]}>
                <div className={styles["form__name"]}>
                  <label
                    htmlFor="voornaam"
                    className={styles["form__name--label"]}
                  >
                    Naam kind{" "}
                    <span className={styles["form__name--required"]}></span>
                  </label>
                  <div className={styles["form__name--inputs"]}>
                    <div className={styles["input-wrapper"]}>
                      <input
                        className={`${styles["form__name--input"]} ${
                          errors.firstName ? styles.error : ""
                        }`}
                        id="voornaam"
                        type="text"
                        name="firstName"
                        placeholder="Voornaam kind"
                        value={formData.firstName}
                        onChange={handleInputChange}
                      />
                      {errors.firstName && (
                        <p className={styles["error-message"]}>
                          {errors.firstName}
                        </p>
                      )}
                    </div>

                    <div className={styles["input-wrapper"]}>
                      <input
                        className={`${styles["form__name--input"]} ${
                          errors.lastName ? styles.error : ""
                        }`}
                        id="naam"
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        placeholder="Achternaam"
                      />
                      {errors.lastName && (
                        <p className={styles["error-message"]}>
                          {errors.lastName}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className={styles["registration-form__contact"]}>
                  <div className={styles["registration-form__contact-content"]}>
                    <h3 className={styles["registration-form__subheading"]}>
                      Contactgegevens
                    </h3>
                    <div className={styles["registration-form__contacts"]}>
                      <div className={styles["form__name"]}>
                        <label
                          htmlFor="ouderVoornaam"
                          className={styles["form__name--label"]}
                        >
                          Naam ouder of voogd{" "}
                          <span
                            className={styles["form__name--required"]}
                          ></span>
                        </label>
                        <div className={styles["form__name--inputs"]}>
                          <div className={styles["input-wrapper"]}>
                            <input
                              className={`${styles["form__name--input"]} ${
                                errors.parentFirstName ? styles.error : ""
                              }`}
                              id="ouderVoornaam"
                              type="text"
                              name="parentFirstName"
                              value={formData.parentFirstName}
                              onChange={handleInputChange}
                              placeholder="Voornaam"
                            />
                            {errors.parentFirstName && (
                              <p className={styles["error-message"]}>
                                {errors.parentFirstName}
                              </p>
                            )}
                          </div>
                          <div className={styles["input-wrapper"]}>
                            <input
                              className={`${styles["form__name--input"]} ${
                                errors.parentLastName ? styles.error : ""
                              }`}
                              id="ouderNaam"
                              type="text"
                              name="parentLastName"
                              value={formData.parentLastName}
                              onChange={handleInputChange}
                              placeholder="Achternaam"
                            />
                            {errors.parentLastName && (
                              <p className={styles["error-message"]}>
                                {errors.parentLastName}
                              </p>
                            )}
                          </div>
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
                          <div className={styles["input-wrapper"]}>
                            <input
                              className={`${
                                styles["registration-form__input"]
                              } ${errors.email ? styles.error : ""}`}
                              id="email"
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              placeholder="Uw email"
                            />
                            {errors.email && (
                              <p className={styles["error-message"]}>
                                {errors.email}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className={styles["registration-form__field"]}>
                          <label
                            className={styles["registration-form__label"]}
                            htmlFor="phone"
                          >
                            Telefoonnummer:
                          </label>
                          <div className={styles["input-wrapper"]}>
                            <input
                              className={`${
                                styles["registration-form__input"]
                              } ${errors.phoneNumber ? styles.error : ""}`}
                              id="phone"
                              type="tel"
                              name="phoneNumber"
                              value={formData.phoneNumber}
                              onChange={handleInputChange}
                              placeholder="+(landcode) XXX XXX XXX"
                              maxLength={15}
                            />
                            {errors.phoneNumber && (
                              <p className={styles["error-message"]}>
                                {errors.phoneNumber}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    <h3 className={styles["registration-form__subheading"]}>
                      Adres
                    </h3>
                    <div className={styles["registration-form__address"]}>
                      <div className={styles["postcode-gemeente-row"]}>
                        <div className={styles["registration-form__field"]}>
                          <label
                            className={styles["registration-form__label"]}
                            htmlFor="postcode"
                          >
                            Postcode
                          </label>
                          <div className={styles["input-wrapper"]}>
                            <input
                              className={`${
                                styles["registration-form__input"]
                              } ${errors.postalCode ? styles.error : ""}`}
                              id="postcode"
                              type="text"
                              placeholder="Postcode"
                              name="postalCode"
                              value={formData.postalCode}
                              onChange={handleInputChange}
                            />
                            {errors.postalCode && (
                              <p className={styles["error-message"]}>
                                {errors.postalCode}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className={styles["registration-form__field"]}>
                          <label
                            className={styles["registration-form__label"]}
                            htmlFor="gemeente"
                          >
                            Gemeente
                          </label>
                          <div className={styles["input-wrapper"]}>
                            <input
                              className={`${
                                styles["registration-form__input"]
                              } ${errors.city ? styles.error : ""}`}
                              id="gemeente"
                              type="text"
                              name="city"
                              value={formData.city}
                              onChange={handleInputChange}
                              placeholder="bijv. Brussel"
                            />
                            {errors.city && (
                              <p className={styles["error-message"]}>
                                {errors.city}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className={styles["street-row"]}>
                        <div className={styles["registration-form__field"]}>
                          <label
                            className={styles["registration-form__label"]}
                            htmlFor="straat"
                          >
                            Straat
                          </label>
                          <div className={styles["input-wrapper"]}>
                            <input
                              className={`${
                                styles["registration-form__input"]
                              } ${errors.street ? styles.error : ""}`}
                              id="straat"
                              type="text"
                              name="street"
                              value={formData.street}
                              onChange={handleInputChange}
                              placeholder="bijv. Grotestraat"
                            />
                            {errors.street && (
                              <p className={styles["error-message"]}>
                                {errors.street}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className={styles["house-number-bus-container"]}>
                          <div className={styles["registration-form__field"]}>
                            <label
                              className={styles["registration-form__label"]}
                              htmlFor="huisnummer"
                            >
                              Huisnummer
                            </label>
                            <div className={styles["input-wrapper"]}>
                              <input
                                className={`${
                                  styles["registration-form__input"]
                                } ${errors.houseNumber ? styles.error : ""}`}
                                id="huisnummer"
                                type="text"
                                placeholder="bijv. 31"
                                name="houseNumber"
                                value={formData.houseNumber}
                                onChange={handleInputChange}
                              />
                              {errors.houseNumber && (
                                <p className={styles["error-message"]}>
                                  {errors.houseNumber}
                                </p>
                              )}
                            </div>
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

                  <div className={styles.form__checkboxes}>
                    <p>Voor- en naopvang</p>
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
                        Vink aan wanneer u minstens éénmaal gebruik wil maken
                        van voor- en / of naopvang.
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
      </div>
    </main>
  );
}
