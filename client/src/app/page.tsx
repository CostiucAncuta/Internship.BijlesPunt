"use client";

import { useRouter } from "next/navigation";
import styles from "./page.module.scss";

export default function Home() {
  const router = useRouter();

  const handleLoginRedirect = () => {
    router.push("/pages/userRegistration");
  };

  return (
    <>
      <a
        className={styles["main__link"]}
        href="#"
        onClick={(e) => {
          e.preventDefault();
          handleLoginRedirect();
        }}
      >
        Registratie
      </a>
    </>
  );
}
