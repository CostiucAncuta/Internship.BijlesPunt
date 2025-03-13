import styles from "./page.module.scss";

export default function GiveLessons() {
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
            <a href="#" className={styles["modal-window__link"]}>
              info@bijlespunt.be
            </a>
            .
          </p>
        </div>
      </div>
    </main>
  );
}
