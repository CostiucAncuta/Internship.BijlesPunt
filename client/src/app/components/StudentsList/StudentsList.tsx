import styles from "./StudentsList.module.scss";

export default function StudentsList() {
  return (
    <div className={styles["page-component"]}>
      <h1 className={styles["page-heading"]}>Studentenlijst</h1>
      <div className={styles["page-component__content"]}>
        <p className={styles["page-component__text"]}>Welkom op de Studentenlist pagina</p>
      </div>
    </div>
  );
}