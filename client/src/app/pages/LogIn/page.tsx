"use client";

import styles from "./page.module.scss";
import { useState } from "react";
import { adminLog, refreshAccessToken } from "@/app/api/auth";
import { useRouter } from "next/navigation";
import jwt from "jsonwebtoken";

export default function LogIn() {
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    try {
      const result = await adminLog({ email, password });

      console.log("Resultado de adminLog:", result);

      if (!result.ok) {
        setErrorMessage(
          result.error || "Ongeldige gebruikersnaam of wachtwoord."
        );
        return;
      }

      setSuccessMessage(result.message || "U bent ingelogd!");

      // Usa directamente el accessToken de la respuesta en lugar de sessionStorage
      const accessToken = result.accessToken;

      if (!accessToken) {
        setErrorMessage("Geen toegangstoken ontvangen. Probeer het opnieuw.");
        return;
      }

      // Decodificar el token y verificar el contenido
      const decoded = jwt.decode(accessToken) as jwt.JwtPayload | null;
      console.log("Token decodificado:", decoded);

      if (!decoded || !decoded.role) {
        setErrorMessage("Ongeldige token, neem contact op met de beheerder.");
        return;
      }

      // Redirigir según el rol del usuario
      if (decoded.role === "ADMIN") {
        console.log("Redirigiendo a /pages/formLinks...");
        router.push("/pages/formLinks");
      } else if (decoded.role === "COACH" || decoded.role === "STUDENT") {
        console.log("Redirigiendo a /pages/UsersPage...");
        router.push("/pages/UsersPage");
      } else {
        setErrorMessage("Onbekende rol, neem contact op met de beheerder.");
      }
    } catch (error) {
      console.error("Er ging iets mis", error);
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
