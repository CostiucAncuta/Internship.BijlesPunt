"use client";

import styles from "./page.module.scss";
import { useEffect, useState } from "react";
import { adminLog } from "@/app/api/auth";
import { useRouter } from "next/navigation";
import jwt from "jsonwebtoken";

export default function LogIn() {
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const router = useRouter();

  // useEffect(() => {
  //   const accessToken = sessionStorage.getItem("accessToken");

  //   if (accessToken) {
  //     const decoded = jwt.decode(accessToken) as jwt.JwtPayload | null;

  //     if (decoded && decoded.role) {
  //       if (decoded.role === "ADMIN") {
  //         router.push("/pages/formLinks");
  //       } else if (decoded.role === "COACH" || decoded.role === "STUDENT") {
  //         router.push("/pages/UsersPage");
  //       } else {
  //         setErrorMessage("Onbekende rol, neem contact op met de beheerder.");
  //       }
  //     }
  //   }
  // }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    try {
      const result = await adminLog({ email, password });

      if (result.ok) {
        setSuccessMessage(result.message || "U bent ingelogd!");

        // setTimeout(() => {
        //   if (result.role === "ADMIN") {
        //     router.push("/pages/formLinks"); // Redirección para admins
        //   } else if (result.role === "COACH" || result.role === "STUDENT") {
        //     router.push("/pages/UsersPage"); // Redirección para coaches
        //   } else {
        //     setErrorMessage("Onbekende rol, neem contact op met de beheerder.");
        //   }
        // }, 1000);
      } else {
        setErrorMessage(
          result.error || "Ongeldige gebruikersnaam of wachtwoord."
        );
      }
    } catch (error) {
      console.log("Er ging iets mis", error);
      setErrorMessage(
        "Er ging iets mis bij het inloggen, probeer het later opnieuw."
      );
    }
  };

  return (
    <div className={styles.page}>
      <form className={styles["registration-form"]} onSubmit={handleSubmit}>
        <div className={styles["registration-form__header"]}>
          <h2>Inloggen</h2>
        </div>
        <div className={styles["registration-form__content"]}>
          <div className={styles["registration-form__field"]}>
            <label
              htmlFor="email"
              className={styles["registration-form__label"]}
            >
              Email
            </label>
            <input
              className={styles["registration-form__input"]}
              id="email"
              type="email"
              name="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrorMessage(null);
              }}
              placeholder="Voer uw email in"
              required
            />
          </div>
          <div className={styles["registration-form__field"]}>
            <label
              htmlFor="password"
              className={styles["registration-form__label"]}
            >
              Wachtwoord
            </label>
            <input
              className={styles["registration-form__input"]}
              id="password"
              type="password"
              name="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setErrorMessage(null);
              }}
              placeholder="Voer uw wachtwoord in"
              required
            />
          </div>
          {successMessage && (
            <div className={styles["successMessage"]}>{successMessage}</div>
          )}
          {errorMessage && (
            <div className={styles["errorMessage"]}>{errorMessage}</div>
          )}
          <button className={styles["registration-form__button"]}>
            Inloggen
          </button>
        </div>
      </form>
    </div>
  );
}
