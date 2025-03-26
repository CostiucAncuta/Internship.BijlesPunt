"use client";

import { useState, useEffect } from "react";
import styles from "./Header.module.scss";
import Image from "next/image";
import { FiMenu, FiX } from "react-icons/fi";
import { useRouter } from "next/navigation";

export default function Header() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const logo = "/images/logo_export.png";
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) setMenuOpen(false);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLogIn = () => {
    setMenuOpen(false);
    router.push("/pages/LogIn");
  };

  const handleGiveLessons = () => {
    setMenuOpen(false);
    router.push("/pages/GiveLessons");
  };

  const handleAskLessons = () => {
    setMenuOpen(false);
    router.push("/pages/AskLessons");
  };

  const handleZomerkampen = () => {
    setMenuOpen(false);
    router.push("/pages/zomerkampen");
  };

  const handleForms = () => {
    setMenuOpen(false);
    router.push("/pages/adminPage");
  };

  return (
    <header className={styles.header}>
      <div className={styles["header__left-side"]}>
        <a href="/" className={styles["header__logo-link"]}>
          <Image
            className={styles["header__logo"]}
            src={logo}
            alt="logo of the company"
            width={160}
            height={55}
          />
        </a>
      </div>

      {isMobile && (
        <button
          className={styles["burger-button"]}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX size={30} /> : <FiMenu size={30} />}
        </button>
      )}

      <nav
        className={`${styles["header__right-side"]} ${
          menuOpen ? styles.open : ""
        }`}
      >
        <a
          href="#"
          className={styles["header__link"]}
          onClick={(e) => {
            e.preventDefault();
            handleForms();
          }}
        >
          BijlesPunt
        </a>
        <a
          href="#"
          className={styles["header__link"]}
          onClick={(e) => {
            e.preventDefault();
            handleAskLessons();
          }}
        >
          Bijles Aanvragen
        </a>
        <a
          href="#"
          className={styles["header__link"]}
          onClick={(e) => {
            e.preventDefault();
            handleGiveLessons();
          }}
        >
          Bijles Geven
        </a>

        <a
          href="#"
          className={styles["header__link"]}
          onClick={(e) => {
            e.preventDefault();
            handleZomerkampen();
          }}
        >
          Zomerkampen
        </a>
        <a
          href="#"
          className={styles["header__link"]}
        >
          Zomerkampen
        </a>
        <a
          className={styles["header__link-login"]}
          href="#"
          onClick={(e) => {
            e.preventDefault();
            handleLogIn();
          }}
        >
          Inloggen
        </a>
      </nav>
    </header>
  );
}
