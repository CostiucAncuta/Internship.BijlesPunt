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
      <a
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
      </a>
    </div>
  );
}
