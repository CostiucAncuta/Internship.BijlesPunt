"use client";

import { useState, useEffect } from "react";
import styles from "./Header.module.scss";
import Image from "next/image";
import { FiMenu, FiX } from "react-icons/fi";
import { useRouter } from "next/navigation";
import jwt from "jsonwebtoken";

export default function Header() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [user, setUser] = useState<{ name: string | null } | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const logo = "/images/logo_export.png";

  useEffect(() => {
    const storedToken = sessionStorage.getItem("accessToken");
    if (storedToken) {
      const decoded = jwt.decode(storedToken) as jwt.JwtPayload;
      if (decoded && decoded.name) {
        setUser({ name: decoded.name });
      }
    }

    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) setMenuOpen(false);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLogIn = () => {
    const accessToken = sessionStorage.getItem("accessToken");
    if (accessToken) {
      const decoded = jwt.decode(accessToken) as jwt.JwtPayload;
      if (decoded && decoded.name) {
        setUser({ name: decoded.name });
        setDropdownOpen(true);
      }
    }
    setMenuOpen(false);
    router.push("/pages/LogIn");
  };

  const handleLogout = () => {
    sessionStorage.removeItem("accessToken");
    setUser(null);
    setDropdownOpen(false);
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

  const handleForms = () => {
    setMenuOpen(false);
    router.push("/pages/adminPage");
  };

  const toggleDropdown = () => {
    setDropdownOpen((prevState) => !prevState);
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
        <a href="#" className={styles["header__link"]}>
          Zomerkampen
        </a>

        {user ? (
          <div className={styles["user-dropdown"]}>
            <a
              onClick={toggleDropdown}
              className={styles["header__link-login"]}
            >
              {user.name} <span>▼</span>
            </a>
            {dropdownOpen && (
              <div className={styles["dropdown-menu"]}>
                <ul>
                  <li onClick={handleLogout}>Uitloggen</li>
                </ul>
              </div>
            )}
          </div>
        ) : (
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
        )}
      </nav>
    </header>
  );
}
