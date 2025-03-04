"use client";

import { useRouter } from "next/navigation";
import styles from "./page.module.scss";

export default function Home() {
  const router = useRouter();

  const handleStudentRegistration = () => {
    router.push("/pages/userRegistration");
  };

  const handleCoachRegistration = () => {
    router.push("/pages/coachRegistration");
  };

  return (
    <div className={styles["page"]}>
      <section className={styles["title-page"]}>
        <h1 className={styles["title-page__heading"]}>BijlesPunt</h1>
        <p className={styles["title-page__moto"]}>
          Samen leren, samen groeien!
        </p>
        <a href="#" className={styles["title-page__link"]}>
          Bijles Aanvragen
        </a>
      </section>
      <section className={styles["description-page"]}>
        <div>
          <h2>Ons doel? Jouw krachten laten schitteren!</h2>
        </div>
        <div>
          <div>
            <img src="" alt="" />
            <h3>Altijd dichtbij</h3>
            <p>Bijles aan huis of in centrum Brasschaat, op wandelafstand van GIB, Mater Dei en GO! Atheneum.</p>
          </div>
          <div>
            <img src="" alt="" />
            <h3>Flexibel</h3>
            <p>Een vraag of iets onduidelijk? Loop na je les even binnen en we lossen het samen op!</p>
          </div>
          <div>
            <img src="" alt="" />
            <h3>Kwaliteit</h3>
            <p>Onze coaches worden zorgvuldig geselecteerd en blijven onder voortdurende begeleiding.</p>
          </div>
        </div>
      </section>
      <section></section>
      {/* <a
        className={styles["student__link"]}
        href="#"
        onClick={(e) => {
          e.preventDefault();
          handleStudentRegistration();
        }}
      >
        Student Registreren
      </a>
      <a
        className={styles["coach__link"]}
        href="#"
        onClick={(e) => {
          e.preventDefault();
          handleCoachRegistration();
        }}
      >
        Coach Registreren
      </a> */}
    </div>
  );
}
