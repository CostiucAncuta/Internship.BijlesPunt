"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import styles from "./page.module.scss";

export default function Home() {
  const router = useRouter();

  const handleStudentRegistration = () => {
    router.push("/pages/userRegistration");
  };

  const handleCoachRegistration = () => {
    router.push("/pages/coachRegistration");
  };

  const location = "/images/logo_location.png";
  const waves = "/images/waves.png";
  const quality = "/images/quality.png";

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
        <div className={styles["description-page__heading"]}>
          <h2>Ons doel? Jouw krachten laten schitteren!</h2>
        </div>
        <div className={styles["description-page__content"]}>
          <div className={styles["description-page__item"]}>
            <Image
              className={styles["description-page__image"]}
              src={location}
              alt="location icon"
              width={180}
              height={180}
            />
            <h3 className={styles["description-page__subheading"]}>Altijd dichtbij</h3>
            <p className={styles["description-page__text"]}>
              Bijles aan huis of in centrum Brasschaat, op wandelafstand van
              GIB, Mater Dei en GO! Atheneum.
            </p>
          </div>
          <div className={styles["description-page__item"]}>
            <Image
              className={styles["description-page__image"]}
              src={waves}
              alt="three colorful curvy lines"
              width={180}
              height={180}
            />
            <h3 className={styles["description-page__subheading"]}>Flexibel</h3>
            <p className={styles["description-page__text"]}>
              Een vraag of iets onduidelijk? Loop na je les even binnen en we
              lossen het samen op!
            </p>
          </div>
          <div className={styles["description-page__item"]}>
            <Image
              className={styles["description-page__image"]}
              src={quality}
              alt="quality check sign"
              width={180}
              height={180}
            />
            <h3 className={styles["description-page__subheading"]}>Kwaliteit</h3>
            <p className={styles["description-page__text"]}>
              Onze coaches worden zorgvuldig geselecteerd en blijven onder
              voortdurende begeleiding.
            </p>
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
