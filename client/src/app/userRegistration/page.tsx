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
    setSelectedRole(e.target.value);
    setFormData({ ...formData, role: e.target.value });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:3001/students/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (response.ok) {
        alert("User registered successfully!");
        setFormData({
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
      } else {
        alert("Error: " + data.error);
      }
    } catch (error) {
      console.error("Registration error:", error);
      alert("Something went wrong.");
    }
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
                placeholder="Voornaam van de student"
                required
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
                placeholder="Naam van de student"
                required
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
                ref={birthdateRef}
                required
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
                placeholder="School van de student"
                required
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
                placeholder="Studiejaar van de student"
                required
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
                placeholder="Studiegebied van de student"
                required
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
                placeholder="Als u nog iets wilt toevoegen..."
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
                placeholder="Uw email"
              />
            </div>
            {selectedRole === "Student" ? <Student /> : <ContactPerson />}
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
                  placeholder="Postcode"
                  required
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
                  placeholder="bijv. Brussel"
                  required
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
                  placeholder="bijv. Grotestraat"
                  required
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
                  placeholder="bijv. 31"
                  required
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
