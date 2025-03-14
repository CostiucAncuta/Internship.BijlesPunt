import styles from "./CoachList.module.scss";

export default function CoachList() {
  return (
    <div className={styles["page-component"]}>
      <h1 className={styles["page-heading"]}>Coachlijst</h1>
      <div className={styles["page-component__content"]}>
        <p className={styles["page-component__text"]}>Welkom op de Coachlist pagina</p>
      </div>
    </div>
  );
}