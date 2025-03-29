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
  const [user, setUser] = useState<{
    name: string | null;
    role?: string;
  } | null>(null);
  // const [dropdownOpen, setDropdownOpen] = useState(false);

  const logo = "/images/logo_export.png";

  useEffect(() => {
    const checkUser = () => {
      const storedToken = sessionStorage.getItem("accessToken");
      if (storedToken) {
        const decoded = jwt.decode(storedToken) as jwt.JwtPayload;
        if (decoded && decoded.name) {
          setUser({ name: decoded.name, role: decoded.role });
        }
      } else {
        setUser(null);
      }
    };

    checkUser();
    window.addEventListener("storage", checkUser);

    const handleResize = () => {
      setIsMobile(window.innerWidth <= 960);
      if (window.innerWidth > 960) setMenuOpen(false);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("storage", checkUser);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const storedToken = sessionStorage.getItem("accessToken");
      if (storedToken) {
        const decoded = jwt.decode(storedToken) as jwt.JwtPayload;
        if (decoded && decoded.name) {
          setUser({ name: decoded.name, role: decoded.role });
        }
      } else {
        setUser(null);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleLogIn = () => {
    // const accessToken = sessionStorage.getItem("accessToken");
    // if (accessToken) {
    //   const decoded = jwt.decode(accessToken) as jwt.JwtPayload;
    //   if (decoded && decoded.name) {
    //     setUser({ name: decoded.name });
    //     setDropdownOpen(true);
    //     return;
    //   }
    // }
    // setMenuOpen(false);
    router.push("/pages/LogIn");
  };

  const handleLogout = () => {
    sessionStorage.removeItem("accessToken");
    setUser(null);
    // setDropdownOpen(false);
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

  // const toggleDropdown = () => {
  //   setDropdownOpen((prevState) => !prevState);
  // };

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

        {user ? (
          <div className={styles["user-dropdown"]}>
            <a className={styles["header__link-login"]}>
              {user.name} <span>☰</span>
            </a>
            <div className={styles["dropdown-menu"]}>
              <div className={styles["dropdown-menu-options"]}>
                {user.role === "ADMIN" ? (
                  <a href="/pages/adminPage">Admin Panel</a>
                ) : (
                  <a href="/pages/UsersPage">User Page</a>
                )}
                <a onClick={handleLogout}>Uitloggen</a>
              </div>
            </div>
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
