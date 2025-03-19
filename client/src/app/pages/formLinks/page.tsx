"use client";

import { useState, useEffect } from "react";
import styles from "./page.module.scss";
import { useRouter } from "next/navigation";
import jwt from "jsonwebtoken";

export default function formLinks() {
  const router = useRouter();

  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const accessToken = sessionStorage.getItem("accessToken");
    console.log(accessToken);

    if (!accessToken) {
      router.push("/pages/LogIn");
      return;
    }

    const decoded = jwt.decode(accessToken) as jwt.JwtPayload;

    if (decoded.role !== "ADMIN") {
      console.log("Not admin, redirecting...");
      router.push("/pages/Unauthorized");
    } else {
      console.log("Admin, continuing...");
      setIsAdmin(true);
    }
  }, [router]);

  const handleStudentRegistration = () => {
    router.push("/pages/userRegistration");
  };

  const handleCoachRegistration = () => {
    router.push("/pages/coachRegistration");
  };

  if (isAdmin === null) return <p>Loading...</p>;
  if (!isAdmin) return <p>You don't have access to this page.</p>;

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
