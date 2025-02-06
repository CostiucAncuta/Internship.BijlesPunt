import styles from "./page.module.scss";
import Image from "next/image";

export default function Header() {
  const logo = "/images/logo.png";

  return (
    <header className={styles.header}>
      <div className={styles["header__left-side"]}>
        <Image
          className={styles["header__logo"]}
          src={logo}
          alt="logo of the company"
          width={150}
          height={60}
        />
      </div>
      <div className={styles["header__right-side"]}>
        <a href="" className={styles["header__link"]}>BijlesPunt</a>
        <a href="" className={styles["header__link"]}>Bijles Aanvragen</a>
        <a href="" className={styles["header__link"]}>Bijles Geven</a>
      </div>
    </header>
  );
}
