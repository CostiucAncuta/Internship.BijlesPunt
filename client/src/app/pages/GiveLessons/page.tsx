"use client";

import styles from "./page.module.scss";

export default function GiveLessons() {
  const handleMailtoClick = (e: any) => {
    e.preventDefault();
    window.open("mailto:info@bijlespunt.be", "_blank");
  };

  return (
    <main className={styles.page}>
      <div className={styles["modal-window"]}>
        <div className={styles["modal-window__content"]}>
          <h1 className={styles["modal-window__heading"]}>Bijles geven</h1>
          <p className={styles["modal-window__text"]}>
            Interesse om zelf bijles te geven en coach te worden? Via het
            BijlesPunt deelplatform brengen we coaches en studenten in contact
            met elkaar. Meer weten of zin in een vrijblijvend gesprek? Laat het
            ons weten via{" "}
            <a
              className={styles["modal-window__link"]}
              onClick={handleMailtoClick}
            >
              info@bijlespunt.be
            </a>
            .
          </p>
        </div>
      </div>
    </main>
  );
}
