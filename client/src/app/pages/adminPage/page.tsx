import styles from "./page.module.scss";
import Dashboard from "@/app/components/Dashboard/Dashboard";

export default function adminPage() {
  return (
    <main className={styles.page}>
      <div className={styles["page-content"]}>
        <aside className={styles["page-sidebar"]}>
          <a href="#" className={styles["page-sidebar__link"]}>
            Dashboard
          </a>
          <a href="#" className={styles["page-sidebar__link"]}>
            Studentenlijst
          </a>
          <a href="#" className={styles["page-sidebar__link"]}>
            Coachlijst
          </a>
          <a href="#" className={styles["page-sidebar__link"]}>
            Administratie
          </a>
        </aside>
        <Dashboard />
      </div>
    </main>
  );
}
