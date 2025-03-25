"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import styles from "./StudentsList.module.scss";

export default function StudentenLijst() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [showOverlay, setShowOverlay] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  const bijlespunt = "/images/logo_location.png";

  const students = [
    {
      name: "Lucas",
      surname: "Vermeulen",
      email: "lucas.vermeulen@gmail.com",
      birthday: "15.03.2008",
      phone: "+32 472 85 14 67",
      postalCode: "2000",
      city: "Antwerpen",
      street: "Meir",
      houseNumber: "45",
    },
    {
      name: "Emma",
      surname: "De Smet",
      email: "emma.desmet@gmail.com",
      birthday: "21.10.2009",
      phone: "+32 495 63 29 88",
      postalCode: "9000",
      city: "Gent",
      street: "Veldstraat",
      houseNumber: "12",
      contactName: "Katrien",
      contactSurname: "De Smet",
      contactEmail: "katrien.desmet@hotline.com",
      contactPhone: "+32 475 36 77 42",
    },
    {
      name: "Noah",
      surname: "Peeters",
      email: "noah.peeters@hotmail.com",
      birthday: "03.06.2010",
      phone: "+32 478 12 37 54",
      postalCode: "3000",
      city: "Leuven",
      street: "Bondgenotenlaan",
      houseNumber: "101",
      contactName: "Tom",
      contactSurname: "Peeters",
      contactEmail: "tom.peeters@gmail.com",
      contactPhone: "+32 496 21 58 93",
    },
    {
      name: "Julie",
      surname: "Claes",
      email: "julie.claes@gmail.com",
      birthday: "29.08.2011",
      phone: "+32 460 98 75 43",
      postalCode: "1000",
      city: "Brussel",
      street: "Avenue Louise",
      houseNumber: "150",
      contactName: "Annelies",
      contactSurname: "Claes",
      contactEmail: "annelies.claes@gmail.com",
      contactPhone: "+32 471 88 64 52",
    },
    {
      name: "Liam",
      surname: "Van den Broeck",
      email: "liam.vandenbroeck@gmail.com",
      birthday: "07.12.2007",
      phone: "+32 474 55 21 90",
      postalCode: "3500",
      city: "Hasselt",
      street: "Koning Albertstraat",
      houseNumber: "7",
    },
    {
      name: "Sofie",
      surname: "Maes",
      email: "sofie.maes@gmail.com",
      birthday: "18.02.2012",
      phone: "+32 495 77 46 22",
      postalCode: "8400",
      city: "Oostende",
      street: "Kapellestraat",
      houseNumber: "89",
      contactName: "Peter",
      contactSurname: "Maes",
      contactEmail: "peter.maes@gmail.com",
      contactPhone: "+32 465 98 32 74",
    },
    {
      name: "Mathis",
      surname: "De Clercq",
      email: "mathis.declercq@outlook.com",
      birthday: "05.05.2013",
      phone: "+32 477 31 50 82",
      postalCode: "8000",
      city: "Brugge",
      street: "Steenstraat",
      houseNumber: "23",
      contactName: "Inge",
      contactSurname: "De Clercq",
      contactEmail: "inge.declercq@outlook.com",
      contactPhone: "+32 487 45 12 99",
    },
    {
      name: "Laura",
      surname: "Goossens",
      email: "laura.goossens@gmail.com",
      birthday: "02.11.2008",
      phone: "+32 465 84 72 16",
      postalCode: "9000",
      city: "Gent",
      street: "Korenmarkt",
      houseNumber: "14",
    },
    {
      name: "Victor",
      surname: "Janssens",
      email: "victor.janssens@yahoo.com",
      birthday: "14.07.2014",
      phone: "+32 470 69 38 75",
      postalCode: "2000",
      city: "Antwerpen",
      street: "Lange Nieuwstraat",
      houseNumber: "58",
      contactName: "Marc",
      contactSurname: "Janssens",
      contactEmail: "marc.janssens@yahoo.com",
      contactPhone: "+32 478 23 98 61",
    },
    {
      name: "Elise",
      surname: "Van Damme",
      email: "elise.vandamme@yahoo.com",
      birthday: "09.04.2015",
      phone: "+32 491 28 64 99",
      postalCode: "8500",
      city: "Kortrijk",
      street: "Doorniksestraat",
      houseNumber: "33",
      contactName: "Sofie",
      contactSurname: "Van Damme",
      contactEmail: "sodie.vandamme@hotline.com",
      contactPhone: "+32 465 71 35 42",
    },
    {
      name: "Arthur",
      surname: "De Ridder",
      email: "arthur.deridder@gmail.com",
      birthday: "22.06.2007",
      phone: "+32 479 13 58 20",
      postalCode: "7000",
      city: "Mons",
      street: "Grand-Place",
      houseNumber: "5",
    },
    {
      name: "Charlotte",
      surname: "Willems",
      email: "charlotte.willems@skynet.com",
      birthday: "30.09.2016",
      phone: "+32 468 72 90 41",
      postalCode: "4000",
      city: "Liège",
      street: "Rue Vinâve d'Île",
      houseNumber: "27",
      contactName: "Nathalie",
      contactSurname: "Willems",
      contactEmail: "nathalie.willems@skynet.com",
      contactPhone: "+32 477 65 88 44",
    },
    {
      name: "Florian",
      surname: "De Backer",
      email: "florian.debacker@icloud.com",
      birthday: "17.08.2009",
      phone: "+32 488 65 47 32",
      postalCode: "5000",
      city: "Namur",
      street: "Rue de Fer",
      houseNumber: "18",
    },
    {
      name: "Hanne",
      surname: "Vandenberg",
      email: "hanne.vandenberg@gmail.com",
      birthday: "12.01.2010",
      phone: "+32 487 30 95 81",
      postalCode: "8000",
      city: "Brugge",
      street: "Markt",
      houseNumber: "9",
      contactName: "Jan",
      contactSurname: "Vandenberg",
      contactEmail: "jan.vandenberg@gmail.com",
      contactPhone: "+32 465 99 78 23",
    },
    {
      name: "Jules",
      surname: "Dierckx",
      email: "jules.dierckx@gmail.com",
      birthday: "25.05.2017",
      phone: "+32 475 92 63 04",
      postalCode: "3000",
      city: "Leuven",
      street: "Tiensestraat",
      houseNumber: "76",
      contactName: "Eva",
      contactSurname: "Dierckx",
      contactEmail: "eva.dierckx@gmail.com",
      contactPhone: "+32 495 81 22 76",
    },
    {
      name: "Lotte",
      surname: "De Bruyn",
      email: "lotte.debruyn@hotmail.com",
      birthday: "28.11.2011",
      phone: "+32 496 84 10 55",
      postalCode: "2300",
      city: "Turnhout",
      street: "Gasthuisstraat",
      houseNumber: "6",
      contactName: "Bart",
      contactSurname: "De Bruyn",
      contactEmail: "bart.debruyn@hotline.com",
      contactPhone: "+32 475 22 94 67",
    },
    {
      name: "Maxime",
      surname: "Vandewalle",
      email: "maxime.vandewalle@gmail.com",
      birthday: "15.04.2008",
      phone: "+32 474 36 59 20",
      postalCode: "2800",
      city: "Mechelen",
      street: "Bruul",
      houseNumber: "22",
    },
    {
      name: "Nina",
      surname: "Coenen",
      email: "nina.coenen@yahoo.com",
      birthday: "03.07.2009",
      phone: "+32 495 27 81 65",
      postalCode: "1500",
      city: "Halle",
      street: "Basiliekstraat",
      houseNumber: "45",
      contactName: "Els",
      contactSurname: "Coenen",
      contactEmail: "els.coenen@yahoo.com",
      contactPhone: "+32 478 32 77 99",
    },
    {
      name: "Sebastian",
      surname: "Van Loon",
      email: "sebastian.vanloon@outlook.com",
      birthday: "06.12.2014",
      phone: "+32 471 59 33 82",
      postalCode: "9100",
      city: "Sint-Niklaas",
      street: "Stationsstraat",
      houseNumber: "88",
      contactName: "Koen",
      contactSurname: "Van Loon",
      contactEmail: "koen.vanloon@outlook.com",
      contactPhone: "+32 460 87 12 54",
    },
    {
      name: "Camille",
      surname: "Baeyens",
      email: "camille.baeyens@gmail.com",
      birthday: "23.03.2015",
      phone: "+32 490 71 29 44",
      postalCode: "3500",
      city: "Hasselt",
      street: "Demerstraat",
      houseNumber: "33",
      contactName: "Sofie",
      contactSurname: "Martens",
      contactEmail: "sofie.martens@gmail.com",
      contactPhone: "+32 486 52 93 61",
    },
  ];

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth <= 767);
    };

    // Викликаємо при завантаженні та додаємо слухач подій
    handleResize();
    window.addEventListener("resize", handleResize);

    // Очищення слухача подій при демонтажі компонента
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleStudentClick = (student) => {
    if (isSmallScreen) {
      setSelectedStudent(student);
      setShowOverlay(true); // Показати затемнення
    } else {
      setSelectedStudent(student); // Показати лише деталі без затемнення
    }
  };

  const handleCloseDetails = () => {
    setSelectedStudent(null);
    setShowOverlay(false); // Приховати затемнення
  };

  const handleAddStudent = () => {
    router.push("/pages/userRegistration");
  };

  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.surname}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  return (
    <div className={styles["page-component"]}>
      <h1 className={styles["page-heading"]}>Studentenlijst</h1>
      {showOverlay && isSmallScreen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            zIndex: 999,
          }}
        ></div>
      )}
      <div className={styles["page-component__content"]}>
        <div className={styles["page-component__content--top"]}>
          <input
            type="text"
            className={styles["page-component__content--search"]}
            placeholder="Student zoeken"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <a
            href="#"
            className={styles["page-component__content--add-student"]}
            onClick={(e) => {
              e.preventDefault();
              handleAddStudent();
            }}
          >
            Student toevoegen
          </a>
        </div>
        <div className={styles["page-component__content--wrapper"]}>
          <ul className={styles["page-component__content--list"]}>
            {filteredStudents.map((student, index) => (
              <li
                key={index}
                style={{
                  backgroundColor: index % 2 === 0 ? "#f9f9f9" : "#fff",
                }}
                className={styles["page-component__content--list-item"]}
                onClick={() => handleStudentClick(student)}
              >
                <strong
                  className={styles["page-component__content--list-name"]}
                >
                  {student.name} {student.surname}
                </strong>
                <span className={styles["page-component__content--list-email"]}>
                  {student.email}
                </span>
                <span className={styles["page-component__content--list-phone"]}>
                  {student.phone}
                </span>
              </li>
            ))}
          </ul>
          {selectedStudent && (
            <div className={styles["student-details"]}>
              <h2 className={styles["student-details__heading"]}>
                Studentgegevens
              </h2>
              <img src={bijlespunt} alt="" width={"200"} />
              <p className={styles["student-details__category"]}>
                <strong>Voornaam:</strong> {selectedStudent.name}
              </p>
              <p className={styles["student-details__category"]}>
                <strong>Naam:</strong> {selectedStudent.surname}
              </p>
              <p className={styles["student-details__category"]}>
                <strong>Email:</strong> {selectedStudent.email}
              </p>
              <p className={styles["student-details__category"]}>
                <strong>Telefoonnummer:</strong> {selectedStudent.phone}
              </p>
              <p className={styles["student-details__category"]}>
                <strong>Geboortedatum:</strong> {selectedStudent.birthday}
              </p>
              <p className={styles["student-details__category"]}>
                <strong>School:</strong> {selectedStudent.school}
              </p>
              <p className={styles["student-details__category"]}>
                <strong>Studiejaar:</strong> {selectedStudent.studyYear}
              </p>
              <p className={styles["student-details__category"]}>
                <strong>Studiegebied:</strong> {selectedStudent.fieldOfStudy}
              </p>
              <h3 className={styles["student-details__subheading"]}>Adres</h3>
              <p className={styles["student-details__category"]}>
                {selectedStudent.postalCode} {selectedStudent.city}
              </p>
              <p className={styles["student-details__category"]}>
                {selectedStudent.street} {selectedStudent.houseNumber}
              </p>
              <h3 className={styles["student-details__subheading"]}>
                Contactpersoon
              </h3>
              <p className={styles["student-details__category"]}>
                {selectedStudent.contactName} {selectedStudent.contactSurname}
              </p>
              <p className={styles["student-details__category"]}>
                <strong>Email:</strong> {selectedStudent.contactEmail}
              </p>
              <p className={styles["student-details__category"]}>
                <strong>Telefoonnummer:</strong> {selectedStudent.contactPhone}
              </p>

              <div className={styles["student-details__buttons"]}>
                <button
                  className={styles["student-details__close-button"]}
                  onClick={handleCloseDetails}
                >
                  Sluiten
                </button>
                <button
                  className={styles["student-details__edit-button"]}
                >
                  Bewerking
                </button>
                <button
                  className={styles["student-details__delete-button"]}
                >
                  Verwijderen
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
