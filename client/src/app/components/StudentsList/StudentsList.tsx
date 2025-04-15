"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import styles from "./StudentsList.module.scss";
import { getStudent, deleteStudent, editStudent } from "@/app/api/studentsApi";
import { createContactPerson } from "@/app/api/contactPersonsApi";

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
  const [isEditing, setIsEditing] = useState(false);
  const [editedStudent, setEditedStudent] = useState<StudentType | null>(null);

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
    bus?: string;
    contactPersonId?: number;
    contactPerson?: {
      id?: number;
      firstName?: string;
      lastName?: string;
      email?: string;
      phoneNumber?: string;
      postalCode?: string;
      city?: string;
      street?: string;
      houseNumber?: string;
      bus?: string;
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!editedStudent) return;
    const { name, value } = e.target;
    setEditedStudent({ ...editedStudent, [name]: value });
  };

  const handleEditStudent = async (id: number, studentData: any) => {
    try {
      await editStudent(id, studentData);
    } catch (error) {
      console.log("Error editing data: ", error);
      alert("Error editing student.");
    }
  };

  const handleStartEdit = () => {
    if (!selectedStudent) return;
    setIsEditing(true);

    setEditedStudent({
      ...selectedStudent,
      contactPerson: selectedStudent.contactPerson ?? {
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        postalCode: "",
        city: "",
        street: "",
        houseNumber: "",
        bus: "",
      },
    });
  };

  const handleContactChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setEditedStudent((prev) => {
      if (!prev) return prev;

      return {
        ...prev,
        contactPerson: {
          ...(prev.contactPerson ?? {}),
          [name]: value,
        },
      };
    });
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

  const handleSaveEdit = async () => {
    if (!editedStudent) return;

    try {
      let updatedStudent = { ...editedStudent };

      // Si no tiene contactPersonId pero sí tiene info de contacto:
      if (!editedStudent.contactPersonId && editedStudent.contactPerson) {
        const newContact = await createContactPerson(
          editedStudent.contactPerson
        );
        console.log("Nueva persona de contacto creada:", newContact);
        updatedStudent.contactPersonId = newContact.id;
      }

      // if (updatedStudent.contactPersonId) {
      //   delete updatedStudent.contactPerson;
      // }

      console.log("➡️ Final payload to send:", updatedStudent);

      await handleEditStudent(updatedStudent.id, updatedStudent);

      setStudent((prev) =>
        prev.map((c) => (c.id === updatedStudent.id ? updatedStudent : c))
      );
      setSelectedStudent(updatedStudent);
      setIsEditing(false);
      alert("Student succesvol bijgewerkt.");
    } catch (error) {
      console.log("Edit error: ", error);
      alert("Fout bij het bijwerken van student.");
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
              {isEditing && editedStudent ? (
                <>
                  <h2 className={styles["student-details__heading"]}>
                    Student Bewerken
                  </h2>
                  <h3 className={styles["student-details__subheading"]}>
                    Persoonlijke Gegevens
                  </h3>
                  <p className={styles["student-details__category"]}>
                    <strong>Voornaam: </strong>
                    <input
                      name="firstName"
                      value={editedStudent.firstName}
                      onChange={handleInputChange}
                    />
                  </p>
                  <p className={styles["student-details__category"]}>
                    <strong>Naam: </strong>
                    <input
                      name="lastName"
                      value={editedStudent.lastName}
                      onChange={handleInputChange}
                    />
                  </p>
                  <p className={styles["student-details__category"]}>
                    <strong>Email: </strong>
                    <input
                      name="email"
                      value={editedStudent.email}
                      onChange={handleInputChange}
                    />
                  </p>
                  <p className={styles["student-details__category"]}>
                    <strong>Telefoonnummer: </strong>
                    <input
                      name="phoneNumber"
                      value={editedStudent.phoneNumber}
                      onChange={handleInputChange}
                    />
                  </p>
                  <p className={styles["student-details__category"]}>
                    <strong>Geboortedatum: </strong>
                    <input
                      name="birthDate"
                      value={editedStudent.birthDate}
                      onChange={handleInputChange}
                    />
                  </p>
                  <p className={styles["student-details__category"]}>
                    <strong>School: </strong>
                    <input
                      name="school"
                      value={editedStudent.school}
                      onChange={handleInputChange}
                    />
                  </p>
                  <p className={styles["student-details__category"]}>
                    <strong>Studiejaar: </strong>
                    <input
                      name="studyYear"
                      value={editedStudent.studyYear}
                      onChange={handleInputChange}
                    />
                  </p>
                  <p className={styles["student-details__category"]}>
                    <strong>Studiegebied: </strong>
                    <input
                      name="studyField"
                      value={editedStudent.studyField}
                      onChange={handleInputChange}
                    />
                  </p>
                  <h3 className={styles["student-details__subheading"]}>
                    Adres
                  </h3>
                  <p className={styles["student-details__category"]}>
                    <strong>Postcode: </strong>
                    <input
                      name="postalCode"
                      value={editedStudent.postalCode}
                      onChange={handleInputChange}
                    />
                  </p>
                  <p className={styles["student-details__category"]}>
                    <strong>Gemeente: </strong>
                    <input
                      name="city"
                      value={editedStudent.city}
                      onChange={handleInputChange}
                    />
                  </p>
                  <p className={styles["student-details__category"]}>
                    <strong>Straat: </strong>
                    <input
                      name="street"
                      value={editedStudent.street}
                      onChange={handleInputChange}
                    />
                  </p>
                  <p className={styles["student-details__category"]}>
                    <strong>Huisnummer: </strong>
                    <input
                      name="houseNumber"
                      value={editedStudent.houseNumber}
                      onChange={handleInputChange}
                    />
                  </p>
                  <p className={styles["student-details__category"]}>
                    <strong>Bus: </strong>
                    <input
                      name="bus"
                      value={editedStudent.bus}
                      onChange={handleInputChange}
                    />
                  </p>
                  {editedStudent.contactPerson ? (
                    <>
                      <h3 className={styles["student-details__subheading"]}>
                        Contactpersoon Gegevens
                      </h3>
                      <p className={styles["student-details__category"]}>
                        <strong>Voornaam: </strong>
                        <input
                          name="firstName"
                          value={editedStudent.contactPerson.firstName || ""}
                          onChange={handleContactChange}
                        />
                      </p>
                      <p className={styles["student-details__category"]}>
                        <strong>Naam: </strong>
                        <input
                          name="lastName"
                          value={editedStudent.contactPerson.lastName || ""}
                          onChange={handleContactChange}
                        />
                      </p>
                      <p className={styles["student-details__category"]}>
                        <strong>Email: </strong>
                        <input
                          name="email"
                          value={editedStudent.contactPerson.email || ""}
                          onChange={handleContactChange}
                        />
                      </p>
                      <p className={styles["student-details__category"]}>
                        <strong>Telefoonnummer: </strong>
                        <input
                          name="phoneNumber"
                          value={editedStudent.contactPerson.phoneNumber || ""}
                          onChange={handleContactChange}
                        />
                      </p>

                      <h3 className={styles["student-details__subheading"]}>
                        Contactpersoon adres
                      </h3>
                      <p className={styles["student-details__category"]}>
                        <strong>Straat: </strong>
                        <input
                          name="street"
                          value={editedStudent.contactPerson.street || ""}
                          onChange={handleContactChange}
                        />
                      </p>
                      <p className={styles["student-details__category"]}>
                        <strong>Postcode: </strong>
                        <input
                          name="postalCode"
                          value={editedStudent.contactPerson.postalCode || ""}
                          onChange={handleContactChange}
                        />
                      </p>
                      <p className={styles["student-details__category"]}>
                        <strong>Gemeente: </strong>
                        <input
                          name="city"
                          value={editedStudent.contactPerson.city || ""}
                          onChange={handleContactChange}
                        />
                      </p>
                      <p className={styles["student-details__category"]}>
                        <strong>Bus: </strong>
                        <input
                          name="bus"
                          value={editedStudent.contactPerson.bus || ""}
                          onChange={handleContactChange}
                        />
                      </p>
                    </>
                  ) : (
                    <button
                      className={styles["student-details__edit-button"]}
                      onClick={() => {
                        setEditedStudent((prev) =>
                          prev
                            ? {
                                ...prev,
                                contactPerson: {
                                  firstName: "",
                                  lastName: "",
                                  email: "",
                                  phoneNumber: "",
                                  postalCode: "",
                                  city: "",
                                  street: "",
                                  houseNumber: "",
                                  bus: "",
                                },
                              }
                            : prev
                        );
                      }}
                    >
                      Voeg contactpersoon toe
                    </button>
                  )}

                  <div className={styles["student-details__buttons"]}>
                    <button
                      onClick={handleSaveEdit}
                      className={styles["student-details__close-button"]}
                    >
                      Opslaan
                    </button>
                    <button
                      className={styles["student-details__edit-button"]}
                      onClick={() => {
                        setIsEditing(false);
                        setEditedStudent(null);
                      }}
                    >
                      Annuleren
                    </button>
                  </div>
                </>
              ) : (
                <>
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
                    <strong>Telefoonnummer:</strong>{" "}
                    {selectedStudent.phoneNumber}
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
                  <h3 className={styles["student-details__subheading"]}>
                    Adres
                  </h3>

                  <p className={styles["student-details__category"]}>
                    <strong>Straat:</strong> {selectedStudent.street}{" "}
                    {selectedStudent.houseNumber}
                    {selectedStudent.bus && `, bus ${selectedStudent.bus}`}
                  </p>
                  <p className={styles["coach-details__category"]}>
                    <strong>Postcode:</strong> {selectedStudent.postalCode}
                  </p>
                  <p className={styles["coach-details__category"]}>
                    <strong>Gemeente:</strong> {selectedStudent.city}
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
                        Contactpersoon adres
                      </h3>
                      <p className={styles["student-details__category"]}>
                        <strong>Straat:</strong>{" "}
                        {selectedStudent.contactPerson.street}{" "}
                        {selectedStudent.contactPerson.houseNumber}
                        {selectedStudent.contactPerson.bus &&
                          `, bus ${selectedStudent.contactPerson.bus}`}
                      </p>
                      <p className={styles["student-details__category"]}>
                        <strong>Postcode:</strong>{" "}
                        {selectedStudent.contactPerson.postalCode}
                      </p>
                      <p className={styles["student-details__category"]}>
                        <strong>Gemeente:</strong>{" "}
                        {selectedStudent.contactPerson.city}
                      </p>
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
                    <button
                      className={styles["student-details__edit-button"]}
                      onClick={() => {
                        setIsEditing(true);
                        setEditedStudent(selectedStudent);
                      }}
                    >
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
                </>
              )}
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
