"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import styles from "./CoachList.module.scss";

export default function CoachLijst() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCoach, setSelectedCoach] = useState(null);
  const [showOverlay, setShowOverlay] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  const bijlespunt = "/images/logo_location.png";

  const coaches = [
    {
      name: "Jeroen",
      surname: "Wouters",
      email: "jeroen.wouters@gmail.com",
      birthday: "21.03.1992",
      phone: "+32 471 52 63 21",
      socialNumber: "92.03.21-742-21",
      subject: "Wiskunde",
      level: "Master",
      postalCode: "1500",
      city: "Halle",
      street: "Ninoofsesteenweg",
      houseNumber: "40",
    },
    {
      name: "Hanne",
      surname: "Maes",
      email: "hanne.maes@gmail.com",
      birthday: "12.07.1985",
      phone: "+32 475 21 36 74",
      socialNumber: "85.07.12-652-84",
      subject: "Nederlands",
      level: "Alle niveaus",
      postalCode: "3000",
      city: "Leuven",
      street: "Naamsestraat",
      houseNumber: "15",
    },
    {
      name: "Daan",
      surname: "Verstraeten",
      email: "daan.verstraeten@hotmail.com",
      birthday: "30.01.1990",
      phone: "+32 492 45 87 99",
      socialNumber: "90.01.30-753-22",
      subject: "Chemie",
      level: "Middelbaar: 5de en 6de leerjaar",
      postalCode: "9000",
      city: "Gent",
      street: "Sint-Pietersnieuwstraat",
      houseNumber: "24",
    },
    {
      name: "Sarah",
      surname: "De Vos",
      email: "sarah.devos@school.be",
      birthday: "09.05.1988",
      phone: "+32 486 78 14 55",
      socialNumber: "88.05.09-321-65",
      subject: "Duits",
      level: "Master, Alle niveaus",
      postalCode: "8000",
      city: "Brugge",
      street: "Zuidzandstraat",
      houseNumber: "37",
    },
    {
      name: "Bart",
      surname: "Peeters",
      email: "bart.peeters@school.be",
      birthday: "22.11.1982",
      phone: "+32 471 96 25 33",
      socialNumber: "82.11.22-541-77",
      subject: "Frans",
      level: "Alle niveus",
      postalCode: "2800",
      city: "Mechelen",
      street: "IJzerenleen",
      houseNumber: "10",
    },
    {
      name: "Elke",
      surname: "Vandenberg",
      email: "elke.vandenberg@telenet.be",
      birthday: "14.09.1994",
      phone: "+32 495 33 41 88",
      socialNumber: "94.09.14-859-12",
      subject: "Engels",
      level: "Master",
      postalCode: "1000",
      city: "Brussels",
      street: "Louizalaan",
      houseNumber: "55",
    },
    {
      name: "Wim",
      surname: "Claes",
      email: "wim.claes@gmail.com",
      birthday: "18.06.1986",
      phone: "+32 474 62 88 47",
      socialNumber: "86.06.18-478-99",
      subject: "Informatica / ICT",
      level: "Bachelor",
      postalCode: "1500",
      city: "Halle",
      street: "Kardinaalstraat",
      houseNumber: "7",
    },
    {
      name: "Joke",
      surname: "Coppens",
      email: "joke.coppens@proximus.be",
      birthday: "05.12.1991",
      phone: "+32 493 57 66 29",
      socialNumber: "91.12.05-369-44",
      subject: "Biologie",
      level: "Bachelor",
      postalCode: "9100",
      city: "Sint-Niklaas",
      street: "Mercatorstraat",
      houseNumber: "18",
    },
    {
      name: "Tom",
      surname: "Goossens",
      email: "tom.goossens@outlook.com",
      birthday: "27.02.1989",
      phone: "+32 490 74 39 52",
      socialNumber: "89.02.27-784-60",
      subject: "Economie",
      level: "Master",
      postalCode: "3500",
      city: "Hasselt",
      street: "Koning Albertstraat",
      houseNumber: "29",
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

  const handleCoachClick = (coach) => {
    if (isSmallScreen) {
      setSelectedCoach(coach);
      setShowOverlay(true); // Показати затемнення
    } else {
      setSelectedCoach(coach); // Показати лише деталі без затемнення
    }
  };

  const handleCloseDetails = () => {
    setSelectedCoach(null);
    setShowOverlay(false); // Приховати затемнення
  };

  const handleAddCoach = () => {
    router.push("/pages/coachRegistration");
  };

  const filteredCoaches = coaches.filter((coach) =>
    `${coach.name} ${coach.surname}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  return (
    <div className={styles["page-component"]}>
      <h1 className={styles["page-heading"]}>Coachlijst</h1>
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
            placeholder="Coach zoeken"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <a
            href="#"
            className={styles["page-component__content--add-coach"]}
            onClick={(e) => {
              e.preventDefault();
              handleAddCoach();
            }}
          >
            Coach toevoegen
          </a>
        </div>
        <div className={styles["page-component__content--wrapper"]}>
          <ul className={styles["page-component__content--list"]}>
            {filteredCoaches.map((coach, index) => (
              <li
                key={index}
                style={{
                  backgroundColor: index % 2 === 0 ? "#f9f9f9" : "#fff",
                }}
                className={styles["page-component__content--list-item"]}
                onClick={() => handleCoachClick(coach)}
              >
                <strong
                  className={styles["page-component__content--list-name"]}
                >
                  {coach.name} {coach.surname}
                </strong>
                <span className={styles["page-component__content--list-email"]}>
                  {coach.email}
                </span>
                <span className={styles["page-component__content--list-phone"]}>
                  {coach.phone}
                </span>
              </li>
            ))}
          </ul>
          {selectedCoach && (
            <div className={styles["coach-details"]}>
              <h2 className={styles["coach-details__heading"]}>
                Coachgegevens
              </h2>
              <img src={bijlespunt} alt="" width={"200"} />
              <p className={styles["coach-details__category"]}>
                <strong>Voornaam:</strong> {selectedCoach.name}
              </p>
              <p className={styles["coach-details__category"]}>
                <strong>Naam:</strong> {selectedCoach.surname}
              </p>
              <p className={styles["coach-details__category"]}>
                <strong>Email:</strong> {selectedCoach.email}
              </p>
              <p className={styles["coach-details__category"]}>
                <strong>Telefoonnummer:</strong> {selectedCoach.phone}
              </p>
              <p className={styles["coach-details__category"]}>
                <strong>Geboortedatum:</strong> {selectedCoach.birthday}
              </p>
              <p className={styles["coach-details__category"]}>
                <strong>Rijksregisternummer:</strong>{" "}
                {selectedCoach.socialNumber}
              </p>
              <p className={styles["coach-details__category"]}>
                <strong>Vak & Onderwijsniveau:</strong> {selectedCoach.subject}{" "}
                ({selectedCoach.level})
              </p>
              <h3 className={styles["coach-details__subheading"]}>Adres</h3>
              <p className={styles["coach-details__category"]}>
                {selectedCoach.postalCode} {selectedCoach.city}
              </p>
              <p className={styles["coach-details__category"]}>
                {selectedCoach.street} {selectedCoach.houseNumber}
              </p>
              <div className={styles["coach-details__buttons"]}>
                <button
                  className={styles["coach-details__close-button"]}
                  onClick={handleCloseDetails}
                >
                  Sluiten
                </button>
                <button className={styles["coach-details__edit-button"]}>
                  Bewerking
                </button>
                <button className={styles["coach-details__delete-button"]}>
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
