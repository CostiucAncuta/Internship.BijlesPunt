"use client";

import { useState, useRef, useEffect } from "react";
import styles from "./page.module.scss";
import Student from "../components/Student/page";
import ContactPerson from "../components/ContactPerson/page";

export default function UserRegistration() {
  const [selectedRole, setSelectedRole] = useState("Student");
  const birthdateRef = useRef(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    birthDate: "",
    school: "",
    studyYear: "",
    studyField: "",
    notes: "",
    role: "Student",
    email: "",
    postalCode: "",
    city: "",
    street: "",
    houseNumber: "",
  });

  const handleRoleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newRole = e.target.value;
    setSelectedRole(newRole);
    setFormData({ ...formData, role: newRole });
  };
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    if (birthdateRef.current) {
      const today = new Date().toISOString().split("T")[0];
      birthdateRef.current.max = today;
    }
  }, []);

  return (
    <div className={styles.page}>
      <form className={styles["registration-form"]}>
        <div className={styles["registration-form__left-side"]}>
          <h2 className={styles["registration-form__heading"]}>
            Persoonlijke gegevens
          </h2>
          <div className={styles["registration-form__left-content"]}>
            <div className={styles["registration-form__field"]}>
              <label
                className={styles["registration-form__label"]}
                htmlFor="voornaam"
              >
                Voornaam
              </label>
              <input
                className={styles["registration-form__input"]}
                id="voornaam"
                type="text"
                name="firstName"
                placeholder="Voornaam van de student"
                required
                value={formData.firstName}
                onChange={handleChange}
              />
            </div>
            <div className={styles["registration-form__field"]}>
              <label
                className={styles["registration-form__label"]}
                htmlFor="naam"
              >
                Naam
              </label>
              <input
                className={styles["registration-form__input"]}
                id="naam"
                type="text"
                name="lastName"
                placeholder="Naam van de student"
                required
                value={formData.lastName}
                onChange={handleChange}
              />
            </div>
            <div className={styles["registration-form__field"]}>
              <label
                className={styles["registration-form__label"]}
                htmlFor="geboortedatum"
              >
                Geboortedatum
              </label>
              <input
                className={styles["registration-form__input"]}
                id="geboortedatum"
                type="date"
                name="birthDate"
                ref={birthdateRef}
                required
                value={formData.birthDate}
                onChange={handleChange}
              />
            </div>
            <div className={styles["registration-form__field"]}>
              <label
                className={styles["registration-form__label"]}
                htmlFor="school"
              >
                School
              </label>
              <input
                className={styles["registration-form__input"]}
                id="school"
                type="text"
                name="school"
                placeholder="School van de student"
                required
                value={formData.school}
                onChange={handleChange}
              />
            </div>
            <div className={styles["registration-form__field"]}>
              <label
                className={styles["registration-form__label"]}
                htmlFor="studiejaar"
              >
                Studiejaar
              </label>
              <input
                className={styles["registration-form__input"]}
                id="studiejaar"
                type="text"
                name="studyYear"
                placeholder="Studiejaar van de student"
                required
                value={formData.studyYear}
                onChange={handleChange}
              />
            </div>
            <div className={styles["registration-form__field"]}>
              <label
                className={styles["registration-form__label"]}
                htmlFor="studiegebied"
              >
                Studiegebied
              </label>
              <input
                className={styles["registration-form__input"]}
                id="studiegebied"
                type="text"
                name="studyField"
                placeholder="Studiegebied van de student"
                required
                value={formData.studyField}
                onChange={handleChange}
              />
            </div>
            <div className={styles["registration-form__field"]}>
              <label
                className={styles["registration-form__label"]}
                htmlFor="notities"
              >
                Notities
              </label>
              <textarea
                className={styles["registration-form__input"]}
                id="notities"
                name="notes"
                placeholder="Als u nog iets wilt toevoegen..."
                value={formData.notes}
                onChange={handleChange}
              ></textarea>
            </div>
          </div>
        </div>
        <div className={styles["registration-form__right-side"]}>
          <div className={styles["registration-form__right-content"]}>
            <h2 className={styles["registration-form__heading"]}>
              Contactgegevens
            </h2>
            <div className={styles["registration-form__choice"]}>
              <p>Neem contact op met de school via:</p>
              <input
                className={styles["registration-form__input"]}
                id="contact-choice-student"
                type="radio"
                name="contact-choice"
                value="Student"
                checked={selectedRole === "Student"}
                onChange={handleRoleChange}
              />
              <label
                className={styles["registration-form__label"]}
                htmlFor="contact-choice-student"
              >
                Student
              </label>
              <input
                className={styles["registration-form__input"]}
                id="contact-choice-contact-person"
                type="radio"
                name="contact-choice"
                value="Contact Person"
                checked={selectedRole === "Contact Person"}
                onChange={handleRoleChange}
              />
              <label
                className={styles["registration-form__label"]}
                htmlFor="contact-choice-contact-person"
              >
                Contactpersoon
              </label>
            </div>
            <div className={styles["registration-form__field"]}>
              <label
                className={styles["registration-form__label"]}
                htmlFor="email"
              >
                E-mailadres van de student
              </label>
              <input
                className={styles["registration-form__input"]}
                id="email"
                type="email"
                name="email"
                placeholder="Uw email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            {selectedRole === "Student" ? (
              <Student
                formData={formData}
                handleChange={handleChange}
                handleSubmit={handleSubmit}
              />
            ) : (
              <ContactPerson
                formData={formData}
                handleChange={handleChange}
                handleSubmit={handleSubmit}
              />
            )}
            <h3 className={styles["registration-form__subheading"]}>Address</h3>
            <div className={styles["registration-form__address"]}>
              <div className={styles["registration-form__field"]}>
                <label
                  className={styles["registration-form__label"]}
                  htmlFor="postcode"
                >
                  Postcode
                </label>
                <input
                  className={styles["registration-form__input"]}
                  id="postal-code"
                  type="text"
                  name="postalCode"
                  placeholder="Postcode"
                  required
                  value={formData.postalCode}
                  onChange={handleChange}
                />
              </div>
              <div className={styles["registration-form__field"]}>
                <label
                  className={styles["registration-form__label"]}
                  htmlFor="stad"
                >
                  Stad
                </label>
                <input
                  className={styles["registration-form__input"]}
                  id="stad"
                  type="text"
                  name="city"
                  placeholder="bijv. Brussel"
                  required
                  value={formData.city}
                  onChange={handleChange}
                />
              </div>
              <div className={styles["registration-form__field"]}>
                <label
                  className={styles["registration-form__label"]}
                  htmlFor="straat"
                >
                  Straat
                </label>
                <input
                  className={styles["registration-form__input"]}
                  id="straat"
                  type="text"
                  name="street"
                  placeholder="bijv. Grotestraat"
                  required
                  value={formData.street}
                  onChange={handleChange}
                />
              </div>
              <div className={styles["registration-form__field"]}>
                <label
                  className={styles["registration-form__label"]}
                  htmlFor="huisnummer"
                >
                  Huisnummer
                </label>
                <input
                  className={styles["registration-form__input"]}
                  id="huisnummer"
                  type="text"
                  name="houseNumber"
                  placeholder="bijv. 31"
                  required
                  value={formData.houseNumber}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>
          <div className={styles["registration-form__button-wrapper"]}>
            <button
              className={styles["registration-form__button"]}
              type="submit"
            >
              Registreren
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
