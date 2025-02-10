"use client";

import { useState, useRef, useEffect } from "react";
import styles from "./page.module.scss";
import ContactPerson from "../_components/ContactPerson/page";
import { createStudent } from "../api/studentsApi";

export default function UserRegistration() {
  const birthdateRef = useRef(null);
  const [showContactPerson, setShowContactPerson] = useState(false);
  // const [studentAddress, setStudentAddress] = useState({
  //   street: "",
  //   houseNumber: "",
  //   bus: "",
  //   postalCode: "",
  //   city: "",
  // });
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    birthDate: "",
    school: "",
    studyYear: "",
    studyField: "",
    notes: "",
    email: "",
    phoneNumber: "",
    street: "",
    houseNumber: "",
    bus: "",
    postalCode: "",
    city: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // const handleAddressChange = (e) => {
  //   const { name, value } = e.target;
  //   setStudentAddress((prevAddress) => ({
  //     ...prevAddress,
  //     [name]: value,
  //   }));
  // };

  const onSubmit = async (e) => {
    e.preventDefault();

    const studentData = { ...formData };

    // const studentData = { ...formData, ...studentAddress }; // Merge address with formData

    try {
      await createStudent(studentData);
      //Add logic to clean the form or send a message.
      alert("Registration complete!");
    } catch (error) {
      console.log("Error creating a new student:", error);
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
      <form className={styles["registration-form"]} onSubmit={onSubmit}>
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
                value={formData.firstName}
                onChange={handleChange}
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
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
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
                name="birthDate"
                value={formData.birthDate}
                onChange={handleChange}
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
                name="school"
                value={formData.school}
                onChange={handleChange}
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
                name="studyYear"
                value={formData.studyYear}
                onChange={handleChange}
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
                name="studyField"
                value={formData.studyField}
                onChange={handleChange}
                placeholder="Studiegebied van de student"
                required
              />
            </div>
            <div className={styles["registration-form__textarea"]}>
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
            <div className={styles["registration-form__contact"]}>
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
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Uw email"
                />
              </div>
              <div className={styles["registration-form__field"]}>
                <label
                  htmlFor="phone"
                  className={styles["registration-form__label"]}
                >
                  Telefoonnummer:
                </label>
                <input
                  className={styles["registration-form__input"]}
                  type="tel"
                  id="phone"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  placeholder="+(landcode) XXX XXX XXX"
                  pattern="^\+[0-9]{1,3} [0-9]{3} [0-9]{3} [0-9]{3}$"
                  title="Voer het nummer in het formaat + (landcode) XXX XXX XXX in"
                />
              </div>
            </div>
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
                  id="postcode"
                  type="text"
                  placeholder="Postcode"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={styles["registration-form__field"]}>
                <label
                  className={styles["registration-form__label"]}
                  htmlFor="gemente"
                >
                  Gemeente
                </label>
                <input
                  className={styles["registration-form__input"]}
                  id="gemeente"
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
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
                  name="street"
                  value={formData.street}
                  onChange={handleChange}
                  placeholder="bijv. Grotestraat"
                  required
                />
              </div>
              <div className={styles["registration-form__house-flat"]}>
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
                    name="houseNumber"
                    value={formData.houseNumber}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className={styles["registration-form__field"]}>
                  <label
                    className={styles["registration-form__label"]}
                    htmlFor="bus"
                  >
                    Bus
                  </label>
                  <input
                    className={styles["registration-form__input"]}
                    id="bus"
                    type="text"
                    placeholder="bijv. C24"
                    name="bus"
                    value={formData.bus}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
            <div className={styles["registration-form__checkbox"]}>
              <input
                className={styles["registration-form__input"]}
                id="checkbox"
                type="checkbox"
                onChange={(e) => setShowContactPerson(e.target.checked)}
              />
              <label
                className={styles["registration-form__label"]}
                htmlFor="checkbox"
              >
                Contactpersoon toevoegen
              </label>
            </div>
            {showContactPerson && (
              <ContactPerson
                studentAddress={{
                  street: formData.street,
                  houseNumber: formData.houseNumber,
                  bus: formData.bus,
                  postalCode: formData.postalCode,
                  city: formData.city,
                }}
                showContactPerson={showContactPerson}
              />
            )}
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
