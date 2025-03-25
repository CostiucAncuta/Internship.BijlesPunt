"use client";

import { useState, useEffect } from "react";
import styles from "./page.module.scss";
import Dashboard from "@/app/components/Dashboard/Dashboard";
import StudentenLijst from "@/app/components/StudentsList/StudentsList";
import CoachLijst from "@/app/components/CoachList/CoachList";
import Administratie from "@/app/components/Administration/Administration";
import { useRouter } from "next/navigation";
import jwt from "jsonwebtoken";

export default function adminPage() {
  const [activeComponent, setActiveComponent] = useState("Dashboard");

  const components: Record<string, JSX.Element> = {
    Dashboard: <Dashboard />,
    StudentenLijst: <StudentenLijst />,
    CoachLijst: <CoachLijst />,
    Administratie: <Administratie />,
  };

  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const accessToken = sessionStorage.getItem("accessToken");

    if (!accessToken) {
      router.push("/pages/LogIn");
      return;
    }

    const decoded = jwt.decode(accessToken) as jwt.JwtPayload;

    if (decoded.role !== "ADMIN") {
      console.log("Not admin, redirecting...");
      router.push("pages/UsersPage");
    } else {
      console.log("Admin, continuing...");
      setIsAdmin(true);
    }
  }, [router]);

  if (isAdmin === null) return <p>Laden...</p>;
  if (!isAdmin)
    return (
      <p className={styles["no-access"]}>
        U heeft geen toegang tot deze pagina.
      </p>
    );

  return (
    <main className={styles.page}>
      <div className={styles["page-content"]}>
        <nav className={styles["page-sidebar"]}>
          {Object.keys(components).map((key) => (
            <a
              key={key}
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveComponent(key);
              }}
              className={`${styles["page-sidebar__link"]} ${
                activeComponent === key ? styles["active-link"] : ""
              }`}
            >
              {key}
            </a>
          ))}
        </nav>
        <div className={styles["page-component"]}>
          {components[activeComponent]}
        </div>
      </div>
    </main>
  );
}
