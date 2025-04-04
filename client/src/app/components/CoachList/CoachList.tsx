"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import styles from "./CoachList.module.scss";
import { getCoaches, deleteCoach } from "@/app/api/coachesApi";

export default function CoachLijst() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [coaches, setCoaches] = useState<CoachType[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCoach, setSelectedCoach] = useState<CoachType | null>(null);
  const [showOverlay, setShowOverlay] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  const bijlespunt = "/images/logo_location.png";

  type CoachType = {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    socialSecurityNumber: string;
    birthDate: string;
    street: string;
    houseNumber: string;
    postalCode: string;
    city: string;
    subjectsAndLevels: { subject: string; educationalLevel: string }[];
  };

  useEffect(() => {
    const fetchCoaches = async () => {
      try {
        const data = await getCoaches();
        setCoaches(data || []);
      } catch (error) {
        console.log("Error fetching coaches:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCoaches();
  }, []);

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

  const handleCoachClick = (coach: any) => {
    if (isSmallScreen) {
      setSelectedCoach(coach);
      setShowOverlay(true); // Показати затемнення
    } else {
      setSelectedCoach(coach); // Показати лише деталі без затемнення
    }
  };

  const handleDeleteCoach = async (id: number) => {
    try {
      await deleteCoach(id);

      setCoaches((prevCoaches) =>
        prevCoaches.filter((coaches) => coaches.id !== id)
      );

      if (selectedCoach?.id === id) {
        setSelectedCoach(null);
        setShowOverlay(false);
      }

      // alert("Coach successfully deleted.");
    } catch (error) {
      console.log("Error deleting coach", error);
      alert("Error deleting coach.");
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
    `${coach.firstName} ${coach.lastName}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  if (loading) return <p>Laden...</p>;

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
                key={coach.id}
                style={{
                  backgroundColor: index % 2 === 0 ? "#f9f9f9" : "#fff",
                }}
                className={styles["page-component__content--list-item"]}
                onClick={() => handleCoachClick(coach)}
              >
                <strong
                  className={styles["page-component__content--list-name"]}
                >
                  {coach.firstName} {coach.lastName}
                </strong>
                <span className={styles["page-component__content--list-email"]}>
                  {coach.email}
                </span>
                <span className={styles["page-component__content--list-phone"]}>
                  {coach.phoneNumber}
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
              <h3 className={styles["coach-details__subheading"]}>
                Persoonlijke Gegevens
              </h3>
              <p className={styles["coach-details__category"]}>
                <strong>Voornaam:</strong> {selectedCoach.firstName}
              </p>
              <p className={styles["coach-details__category"]}>
                <strong>Naam:</strong> {selectedCoach.lastName}
              </p>
              <p className={styles["coach-details__category"]}>
                <strong>Email:</strong> {selectedCoach.email}
              </p>
              <p className={styles["coach-details__category"]}>
                <strong>Telefoonnummer:</strong> {selectedCoach.phoneNumber}
              </p>
              <p className={styles["coach-details__category"]}>
                <strong>Geboortedatum:</strong> {selectedCoach.birthDate}
              </p>
              <p className={styles["coach-details__category"]}>
                <strong>Rijksregisternummer:</strong>{" "}
                {selectedCoach.socialSecurityNumber}
              </p>
              <h3 className={styles["coach-details__subheading"]}>Adres</h3>
              <p className={styles["coach-details__category"]}>
                <strong>Postcode:</strong> {selectedCoach.postalCode}
              </p>
              <p className={styles["coach-details__category"]}>
                <strong>City:</strong> {selectedCoach.city}
              </p>
              <p className={styles["coach-details__category"]}>
                <strong>Straat:</strong> {selectedCoach.street}
              </p>
              <p className={styles["coach-details__category"]}>
                <strong>Huisnummer:</strong> {selectedCoach.houseNumber}
              </p>
              <p className={styles["coach-details__category"]}>
                <strong>Vak & Onderwijsniveau:</strong>
              </p>
              <section className={styles["coach-details__category"]}>
                <table className={styles["subjects-table"]}>
                  <thead>
                    <tr>
                      <th>Vak</th>
                      <th>Onderwijsniveau</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedCoach.subjectsAndLevels.map(
                      (subjectLevel, index) => (
                        <tr key={index}>
                          <td>
                            <u>{subjectLevel.subject}</u>
                          </td>
                          <td>
                            <i>{subjectLevel.educationalLevel}</i>
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </section>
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
                <button
                  className={styles["coach-details__delete-button"]}
                  onClick={() => handleDeleteCoach(selectedCoach.id)}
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
