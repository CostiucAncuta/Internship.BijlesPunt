import styles from "./page.module.scss";

export default function LogIn() {
  return (
    <div className={styles.page}>
      <form className={styles["registration-form"]}>
        <div className={styles["registration-form__header"]}>
          <h2>Inloggen</h2>
        </div>
        <div className={styles["registration-form__content"]}>
          <div className={styles["registration-form__field"]}>
            <label
              htmlFor="email"
              className={styles["registration-form__label"]}
            >
              Email
            </label>
            <input
              className={styles["registration-form__input"]}
              id="email"
              type="email"
              name="email"
              placeholder="Voer uw email in"
              required
            />
          </div>
          <div className={styles["registration-form__field"]}>
            <label
              htmlFor="password"
              className={styles["registration-form__label"]}
            >
              Wachtwoord
            </label>
            <input
              className={styles["registration-form__input"]}
              id="password"
              type="password"
              name="password"
              placeholder="Voer uw wachtwoord in"
              required
            />
          </div>
          <button className={styles["registration-form__button"]}>
            Inloggen
          </button>
        </div>
      </form>
    </div>
  );
}
