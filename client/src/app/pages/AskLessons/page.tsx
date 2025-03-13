import styles from "./page.module.scss";

export default function AskLessons() {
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
                    required
                  />
                  <input
                    className={styles["form__name--input"]}
                    id="naam"
                    type="text"
                    name="lastName"
                    placeholder="Achternaam student"
                    required
                  />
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
                required
              />
              <label
                htmlFor="level"
                className={styles["container-content__form--label"]}
              >
                Niveau
              </label>
              <input
                className={styles["container-content__form--input"]}
                id="level"
                type="text"
                name="level"
                placeholder="Lager"
                required
              />
              <label
                htmlFor="voornaam"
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
                required
              />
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
                required
              />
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
