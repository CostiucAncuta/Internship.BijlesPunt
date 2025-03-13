import styles from "./Dashboard.module.scss";

export default function Dashboard() {
  return (
    <div className={styles["page-component"]}>
      <h1 className={styles["page-heading"]}>Dashboard</h1>
      <div className={styles["page-component__content"]}>
        <div className={styles["page-component__item-student"]}>
          <p className={styles["page-component__item-number"]}>53</p>
          <p className={styles["page-component__item-text"]}>
            studenten ingeschreven
          </p>
        </div>
        <div className={styles["page-component__item-coach"]}>
          <p className={styles["page-component__item-number"]}>10</p>
          <p className={styles["page-component__item-text"]}>
            coaches ingeschreven
          </p>
        </div>
        <div className={styles["page-component__item-session"]}>
          <p className={styles["page-component__item-number"]}>27</p>
          <p className={styles["page-component__item-text"]}>sessies geboekt</p>
        </div>
      </div>
    </div>
  );
}
