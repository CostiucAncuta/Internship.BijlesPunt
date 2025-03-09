"use client";

import styles from "./page.module.scss";
import { useRouter } from "next/navigation";

export default function formLinks() {
  const router = useRouter();

  const handleStudentRegistration = () => {
    router.push("/pages/userRegistration");
  };

  const handleCoachRegistration = () => {
    router.push("/pages/coachRegistration");
  };

  return (
    <div className={styles.page}>
      <a
        href="#"
        className={styles["page__link--student"]}
        onClick={(e) => {
          e.preventDefault();
          handleStudentRegistration();
        }}
      >
        Registreer een student
      </a>
      <a
        href="#"
        className={styles["page__link--coach"]}
        onClick={(e) => {
          e.preventDefault();
          handleCoachRegistration();
        }}
      >
        Registreer een coach
      </a>
    </div>
  );
}
