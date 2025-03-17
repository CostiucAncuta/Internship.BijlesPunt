"use client";

import { useState } from "react";
import styles from "./StudentsList.module.scss";

export default function StudentsList() {
  const [searchQuery, setSearchQuery] = useState("");
  const students = [
    { name: "Lucas", surname: "Vermeulen", email: "lucas.vermeulen@gmail.com" },
    { name: "Emma", surname: "De Smet", email: "emma.desmet@gmail.com" },
    {
      name: "Noah",
      surname: "Peeters",
      email: "noah.peeters@hotmail.com",
    },
    {
      name: "Julie",
      surname: "Claes",
      email: "julie.claes@gmail.com",
    },
    {
      name: "Liam",
      surname: "Van den Broeck",
      email: "liam.vandenbroeck@gmail.com",
    },
    {
      name: "Sofie",
      surname: "Maes",
      email: "sofie.maes@gmail.com",
    },
    {
      name: "Mathis",
      surname: "De Clercq",
      email: "mathis.declercq@outlook.com",
    },
    { name: "Laura", surname: "Goossens", email: "laura.goossens@gmail.com" },
    {
      name: "Victor",
      surname: "Janssens",
      email: "victor.janssens@yahoo.com",
    },
    {
      name: "Elise",
      surname: "Van Damme",
      email: "elise.vandamme@yahoo.com",
    },
    {
      name: "Arthur",
      surname: "De Ridder",
      email: "arthur.deridder@gmail.com",
    },
    {
      name: "Charlotte",
      surname: "Willems",
      email: "charlotte.willems@skynet.com",
    },
    {
      name: "Florian",
      surname: "De Backer",
      email: "florian.debacker@icloud.com",
    },
    {
      name: "Hanne",
      surname: "Vandenberg",
      email: "hanne.vandenberg@gmail.com",
    },
    {
      name: "Jules",
      surname: "Dierckx",
      email: "jules.dierckx@gmail.com",
    },
    {
      name: "Lotte",
      surname: "De Bruyn",
      email: "lotte.debruyn@hotmail.com",
    },
    {
      name: "Maxime",
      surname: "Vandewalle",
      email: "maxime.vandewalle@gmail.com",
    },
    {
      name: "Nina",
      surname: "Coenen",
      email: "nina.coenen@yahoo.com",
    },
    {
      name: "Sebastian",
      surname: "Van Loon",
      email: "sebastian.vanloon@outlook.com",
    },
    { name: "Camille", surname: "Baeyens", email: "camille.baeyens@gmail.com" },
  ];

  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.surname}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  return (
    <div className={styles["page-component"]}>
      <h1 className={styles["page-heading"]}>Studentenlijst</h1>
      <div className={styles["page-component__content"]}>
        <input
          type="text"
          className={styles["page-component__content--search"]}
          placeholder="Student zoeken"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <ul
          style={{ listStyleType: "none", padding: 0 }}
          className={styles["page-component__content--list"]}
        >
          {filteredStudents.map((student, index) => (
            <li
              key={index}
              style={{
                backgroundColor: index % 2 === 0 ? "#f9f9f9" : "#fff",
              }}
              className={styles["page-component__content--list-item"]}
            >
              <strong className={styles["page-component__content--list-name"]}>
                {student.name} {student.surname}
              </strong>
              <span
                className={styles["page-component__content--list-email"]}
                style={{ color: "#555" }}
              >
                {student.email}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
