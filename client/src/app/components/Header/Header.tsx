"use client";

import { useState, useEffect } from "react";
import styles from "./Header.module.scss";
import Image from "next/image";
import { FiMenu, FiX } from "react-icons/fi"; // Іконки для бургер-меню

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const logo = "/images/logo_export.png";
  // Перевіряємо розмір екрану при завантаженні та зміні розміру
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) setMenuOpen(false); // Закриваємо меню на широких екранах
    };

    handleResize(); // Викликаємо при завантаженні
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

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
        <a href="#" className={styles["header__link"]}>
          BijlesPunt
        </a>
        <a href="#" className={styles["header__link"]}>
          Bijles Aanvragen
        </a>
        <a href="#" className={styles["header__link"]}>
          Bijles Geven
        </a>
      </nav>
    </header>
  );
}
