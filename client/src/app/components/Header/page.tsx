import styles from "./page.module.scss";

export default function Header() {
  return (
    <header className={styles.header}>
      <p className={styles["header-title"]}>BijlesPunt.be</p>
    </header>
  );
}
