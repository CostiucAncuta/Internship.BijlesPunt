"use client";

import { useState } from "react";
import styles from "./page.module.scss";
import Dashboard from "@/app/components/Dashboard/Dashboard";
import StudentsList from "@/app/components/StudentsList/StudentsList";
import CoachList from "@/app/components/CoachList/CoachList";
import Administration from "@/app/components/Administration/Administration";

export default function adminPage() {
  const [activeComponent, setActiveComponent] = useState("Dashboard");

  const components: Record<string, JSX.Element> = {
    Dashboard: <Dashboard />,
    StudentsList: <StudentsList />,
    CoachList: <CoachList />,
    Administration: <Administration />,
  };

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
