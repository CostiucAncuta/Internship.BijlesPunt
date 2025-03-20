import styles from "./Administration.module.scss";

export default function Administration() {
  return (
    <div className={styles["page-component"]}>
      <h1 className={styles["page-heading"]}>Administratie</h1>
      <div className={styles["page-component__content"]}>
        <p className={styles["page-component__text"]}>Welkom op de administratieve pagina</p>
      </div>
    </div>
  );
}