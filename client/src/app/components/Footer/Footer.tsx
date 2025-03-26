"use client";

import styles from "./Footer.module.scss";
import { useRouter } from "next/navigation";

export default function Footer() {
  const router = useRouter();

  const handleGiveLessons = () => {
    router.push("/pages/GiveLessons");
  };

  const handleAskLessons = () => {
    router.push("/pages/AskLessons");
  };
  const handleZomerkampen = () => {
    router.push("/pages/zomerkampen");
  };
  const handleForms = () => {
    router.push("/pages/formLinks");
  };

  return (
    <footer className={styles.footer}>
      <div className={styles["footer__top"]}>
        <div className={styles["footer__top-column"]}>
          <p className={styles["footer__top-text"]}>3D Software Lab BV</p>
          <p className={styles["footer__top-text"]}>BE0700384738</p>
        </div>
        <div className={styles["footer__top-link"]}>
          <a href="#" className={styles["footer__top-link--info"]}>
            info@bijlespunt.be
          </a>
        </div>
        <div className={styles["footer__top-column"]}>
          <p className={styles["footer__top-text"]}>Maatschappelijke zetel:</p>
          <p className={styles["footer__top-text"]}>Isenbaertlei 38</p>
          <p className={styles["footer__top-text"]}>2930 Brasschaat</p>
        </div>
      </div>
      <div className={styles["footer__bottom"]}>
        <div className={styles["footer__bottom-links"]}>
          <a
            href="#"
            className={styles["footer__link"]}
            onClick={(e) => {
              e.preventDefault();
              handleAskLessons();
            }}
          >
            Bijles Aanvragen
          </a>
          <a
            href="#"
            className={styles["footer__link"]}
            onClick={(e) => {
              e.preventDefault();
              handleGiveLessons();
            }}
          >
            Bijles Geven
          </a>
          <a
            href="#"
            className={styles["footer__link"]}
            onClick={(e) => {
              e.preventDefault();
              handleForms();
            }}
          >
            BijlesPunt
          </a>

          <a
            href="#"
            className={styles["footer__link"]}
            onClick={(e) => {
              e.preventDefault();
              handleZomerkampen();
            }}
          >
            Zomerkampen
          </a>
        </div>
        <div className={styles["footer__bottom-creator"]}>
          2025. Alle rechten voorbehouden
        </div>
      </div>
    </footer>
  );
}
