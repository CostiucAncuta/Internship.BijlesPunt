"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import styles from "./StudentsList.module.scss";
import { getStudent, deleteStudent } from "@/app/api/studentsApi";

export default function StudentenLijst() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [student, setStudent] = useState<StudentType[]>([]);
  const [loading, setLoading] = useState(true);
  const [showOverlay, setShowOverlay] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<StudentType | null>(
    null
  );
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState<StudentType | null>(
    null
  );

  const bijlespunt = "/images/logo_location.png";

  type StudentType = {
    id: number;
    firstName: string;
    lastName: string;
    birthDate: string;
    school: string;
    studyYear: string;
    studyField: string;
    email: string;
    phoneNumber: string;
    postalCode: string;
    city: string;
    street: string;
    houseNumber: string;
    contactPerson?: {
      firstName: string;
      lastName: string;
      email: string;
      phoneNumber: string;
      postalCode: string;
      city: string;
      street: string;
      houseNumber: string;
    };
  };

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const data = await getStudent();
        setStudent(data || []);
      } catch (error) {
        console.log("Error fetching students:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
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

  const handleStudentClick = (student: any) => {
    if (isSmallScreen) {
      setSelectedStudent(student);
      setShowOverlay(true); // Показати затемнення
    } else {
      setSelectedStudent(student); // Показати лише деталі без затемнення
    }
  };

  const handleDeleteStudent = (student: StudentType) => {
    setStudentToDelete(selectedStudent);
    setShowConfirmModal(true);
  };

  const handleConfirmDeleteStudent = async (id: number) => {
    try {
      await deleteStudent(id);

      setStudent((prevStudents) =>
        prevStudents.filter((student) => student.id !== id)
      );

      if (selectedStudent?.id === id) {
        setSelectedStudent(null);
        setShowOverlay(false);
      }
    } catch (error) {
      console.error("Error deleting student:", error);
      alert("Error deleting student.");
    }
  };

  const handleCloseDetails = () => {
    setSelectedStudent(null);
    setShowOverlay(false); // Приховати затемнення
  };

  const handleAddStudent = () => {
    router.push("/pages/userRegistration");
  };

  const filteredStudents = student.filter((student) =>
    `${student.firstName} ${student.lastName}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  if (loading) return <p>Laden...</p>;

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
                key={student.id}
                style={{
                  backgroundColor: index % 2 === 0 ? "#f9f9f9" : "#fff",
                }}
                className={styles["page-component__content--list-item"]}
                onClick={() => handleStudentClick(student)}
              >
                <strong
                  className={styles["page-component__content--list-name"]}
                >
                  {student.firstName} {student.lastName}
                </strong>
                <span className={styles["page-component__content--list-email"]}>
                  {student.email}
                </span>
                <span className={styles["page-component__content--list-phone"]}>
                  {student.phoneNumber}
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
              <h3 className={styles["student-details__subheading"]}>
                Persoonlijke Gegevens
              </h3>
              <p className={styles["student-details__category"]}>
                <strong>Voornaam:</strong> {selectedStudent.firstName}
              </p>
              <p className={styles["student-details__category"]}>
                <strong>Naam:</strong> {selectedStudent.lastName}
              </p>
              <p className={styles["student-details__category"]}>
                <strong>Email:</strong> {selectedStudent.email}
              </p>
              <p className={styles["student-details__category"]}>
                <strong>Telefoonnummer:</strong> {selectedStudent.phoneNumber}
              </p>
              <p className={styles["student-details__category"]}>
                <strong>Geboortedatum:</strong> {selectedStudent.birthDate}
              </p>
              <p className={styles["student-details__category"]}>
                <strong>School:</strong> {selectedStudent.school}
              </p>
              <p className={styles["student-details__category"]}>
                <strong>Studiejaar:</strong> {selectedStudent.studyYear}
              </p>
              <p className={styles["student-details__category"]}>
                <strong>Studiegebied:</strong> {selectedStudent.studyField}
              </p>
              <h3 className={styles["student-details__subheading"]}>Adres</h3>
              <p className={styles["student-details__category"]}>
                {selectedStudent.postalCode} {selectedStudent.city}
              </p>
              <p className={styles["student-details__category"]}>
                {selectedStudent.street} {selectedStudent.houseNumber}
              </p>
              {selectedStudent?.contactPerson ? (
                <>
                  <h3 className={styles["student-details__subheading"]}>
                    Contactpersoon
                  </h3>
                  <p className={styles["student-details__category"]}>
                    <strong>Voornaam:</strong>{" "}
                    {selectedStudent.contactPerson.firstName}
                  </p>
                  <p className={styles["student-details__category"]}>
                    <strong>Naam:</strong>{" "}
                    {selectedStudent.contactPerson.lastName}
                  </p>
                  <p className={styles["student-details__category"]}>
                    <strong>Email:</strong>{" "}
                    {selectedStudent.contactPerson.email}
                  </p>
                  <p className={styles["student-details__category"]}>
                    <strong>Telefoonnummer:</strong>{" "}
                    {selectedStudent.contactPerson.phoneNumber}
                  </p>
                  <h3 className={styles["student-details__subheading"]}>
                    Contactpersoon Adres
                  </h3>
                  {selectedStudent.contactPerson.postalCode ||
                  selectedStudent.contactPerson.street ||
                  selectedStudent.contactPerson.houseNumber ? (
                    <>
                      <p className={styles["student-details__category"]}>
                        {selectedStudent.contactPerson.postalCode}{" "}
                        {selectedStudent.contactPerson.city}
                      </p>
                      <p className={styles["student-details__category"]}>
                        {selectedStudent.contactPerson.street}{" "}
                        {selectedStudent.contactPerson.houseNumber}
                      </p>
                    </>
                  ) : (
                    <p className={styles["student-details__category"]}>
                      <i>Same Student address</i>
                    </p>
                  )}
                </>
              ) : (
                <p className={styles["student-details__category"]}>
                  <i>Geen contactpersoon</i>
                </p>
              )}

              <div className={styles["student-details__buttons"]}>
                <button
                  className={styles["student-details__close-button"]}
                  onClick={handleCloseDetails}
                >
                  Sluiten
                </button>
                <button className={styles["student-details__edit-button"]}>
                  Bewerking
                </button>
                <button
                  className={styles["student-details__delete-button"]}
                  onClick={() => {
                    setStudentToDelete(selectedStudent);
                    setShowConfirmModal(true);
                  }}
                >
                  Verwijderen
                </button>
              </div>
            </div>
          )}
          {showConfirmModal && studentToDelete && (
            <div className={styles["confirm-modal"]}>
              <div className={styles["confirm-modal__content"]}>
                <h3>
                  Weet je zeker dat je student {studentToDelete.firstName}{" "}
                  {studentToDelete.lastName} wilt verwijderen?
                </h3>
                <div className={styles["confirm-modal__buttons"]}>
                  <button
                    onClick={() => {
                      handleConfirmDeleteStudent(studentToDelete.id);
                      setShowConfirmModal(false);
                    }}
                  >
                    Ja, verwijderen
                  </button>
                  <button onClick={() => setShowConfirmModal(false)}>
                    Annuleren
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
