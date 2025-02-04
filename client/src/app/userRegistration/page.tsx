"use client";

import { useState, useRef, useEffect } from "react";
import styles from "./page.module.scss";

// This component collects all data and sends it to the backend.
export default function UserRegistration() {
  // State to hold the complete form data.
  const [formData, setFormData] = useState({
    // Personal data:
    firstName: "",
    lastName: "",
    birthDate: "",
    school: "",
    studyYear: "",
    studyField: "",
    notes: "",
    // Student contact data:
    email: "",
    phoneNumber: "",
    street: "",
    houseNumber: "",
    bus: "", // optional
    postalCode: "",
    city: "",
    // Contact Person data:
    addContactPerson: false, // Checkbox: add a contact person?
    useStudentAddress: false, // Checkbox: use student’s address for contact person?
    cpFirstName: "",
    cpLastName: "",
    cpEmail: "",
    cpPhoneNumber: "",
    cpStreet: "",
    cpHouseNumber: "",
    cpBus: "",
    cpPostalCode: "",
    cpCity: "",
  });

  // For the birth date input: we use a ref to set a maximum value.
  const birthdateRef = useRef<HTMLInputElement>(null);

  // Set the maximum birth date to today (prevent future dates).
  useEffect(() => {
    if (birthdateRef.current) {
      const today = new Date().toISOString().split("T")[0];
      birthdateRef.current.max = today;
    }
  }, []);

  // Generic change handler for text inputs and textareas.
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type, checked } = e.target;
    // For checkboxes, use the checked property.
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // When the "add contact person" checkbox changes, we update formData.
  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData({ ...formData, [name]: checked });
  };

  // Optionally, if "use student address" is checked for the contact person,
  // you could copy student address fields into contact person fields.
  useEffect(() => {
    if (formData.useStudentAddress) {
      setFormData((prev) => ({
        ...prev,
        cpStreet: prev.street,
        cpHouseNumber: prev.houseNumber,
        cpBus: prev.bus,
        cpPostalCode: prev.postalCode,
        cpCity: prev.city,
      }));
    }
  }, [
    formData.useStudentAddress,
    formData.street,
    formData.houseNumber,
    formData.bus,
    formData.postalCode,
    formData.city,
  ]);

  // When the form is submitted, send the data to the backend.
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Check if the contact person checkbox is checked
    const isContactPerson = contactCheckbox.checked;
    // Determine the endpoint based on whether contact person is added.

    let endpoint = "";

    if (isContactPerson) {
      endpoint = "http://localhost:3001/contact-persons/userRegistration";
    } else {
      endpoint = "http://localhost:3001/students/userRegistration";
    }

    // Send the data
    fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then((response) => response.json())
      .then((data) => console.log("Data submitted successfully:", data))
      .catch((error) => console.error("Error:", error));

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (response.ok) {
        alert("User registered successfully!");
        // Reset the form.
        setFormData({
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
          addContactPerson: false,
          useStudentAddress: false,
          cpFirstName: "",
          cpLastName: "",
          cpEmail: "",
          cpPhoneNumber: "",
          cpStreet: "",
          cpHouseNumber: "",
          cpBus: "",
          cpPostalCode: "",
          cpCity: "",
        });
      } else {
        alert("Error: " + data.error);
      }
    } catch (error) {
      console.error("Registration error:", error);
      alert("Something went wrong.");
    }
  };

  return (
    <div className={styles.page}>
      <form
        className={styles["registration-form"]}
        onSubmit={handleSubmit}
        method="POST"
      >
        {/* LEFT SIDE: Personal Data */}
        <div className={styles["registration-form__left-side"]}>
          <h2 className={styles["registration-form__heading"]}>
            Persoonlijke gegevens
          </h2>
          <div className={styles["registration-form__left-content"]}>
            <div className={styles["registration-form__field"]}>
              <label
                htmlFor="firstName"
                className={styles["registration-form__label"]}
              >
                Voornaam*
              </label>
              <input
                className={styles["registration-form__input"]}
                id="firstName"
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
                htmlFor="lastName"
                className={styles["registration-form__label"]}
              >
                Naam*
              </label>
              <input
                className={styles["registration-form__input"]}
                id="lastName"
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
                htmlFor="birthDate"
                className={styles["registration-form__label"]}
              >
                Geboortedatum*
              </label>
              <input
                className={styles["registration-form__input"]}
                id="birthDate"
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
                htmlFor="school"
                className={styles["registration-form__label"]}
              >
                School*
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
                htmlFor="studyYear"
                className={styles["registration-form__label"]}
              >
                Studiejaar*
              </label>
              <input
                className={styles["registration-form__input"]}
                id="studyYear"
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
                htmlFor="studyField"
                className={styles["registration-form__label"]}
              >
                Studiegebied*
              </label>
              <input
                className={styles["registration-form__input"]}
                id="studyField"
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
                htmlFor="notes"
                className={styles["registration-form__label"]}
              >
                Notities
              </label>
              <textarea
                className={styles["registration-form__input"]}
                id="notes"
                name="notes"
                placeholder="Als u nog iets wilt toevoegen..."
                value={formData.notes}
                onChange={handleChange}
              ></textarea>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: Student Contact Data and Address */}
        <div className={styles["registration-form__right-side"]}>
          <div className={styles["registration-form__right-content"]}>
            <h2 className={styles["registration-form__heading"]}>
              Contactgegevens Student
            </h2>
            <div className={styles["registration-form__field"]}>
              <label
                htmlFor="email"
                className={styles["registration-form__label"]}
              >
                E-mailadres*
              </label>
              <input
                className={styles["registration-form__input"]}
                id="email"
                type="email"
                name="email"
                placeholder="E-mailadres van de student"
                required
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            <div className={styles["registration-form__field"]}>
              <label
                htmlFor="phoneNumber"
                className={styles["registration-form__label"]}
              >
                Telefoonnummer*
              </label>
              <input
                className={styles["registration-form__input"]}
                id="phoneNumber"
                type="tel"
                name="phoneNumber"
                placeholder="+(landcode) 123 456 789"
                required
                value={formData.phoneNumber}
                onChange={handleChange}
              />
            </div>
            <h3 className={styles["registration-form__subheading"]}>
              Adres Student
            </h3>
            <div className={styles["registration-form__address"]}>
              <div className={styles["registration-form__field"]}>
                <label
                  htmlFor="street"
                  className={styles["registration-form__label"]}
                >
                  Straat*
                </label>
                <input
                  className={styles["registration-form__input"]}
                  id="street"
                  type="text"
                  name="street"
                  placeholder="Bijv. Grotestraat"
                  required
                  value={formData.street}
                  onChange={handleChange}
                />
              </div>
              <div className={styles["registration-form__field"]}>
                <label
                  htmlFor="houseNumber"
                  className={styles["registration-form__label"]}
                >
                  Huisnummer*
                </label>
                <input
                  className={styles["registration-form__input"]}
                  id="houseNumber"
                  type="text"
                  name="houseNumber"
                  placeholder="Bijv. 31"
                  required
                  value={formData.houseNumber}
                  onChange={handleChange}
                />
              </div>
              <div className={styles["registration-form__field"]}>
                <label
                  htmlFor="bus"
                  className={styles["registration-form__label"]}
                >
                  Bus
                </label>
                <input
                  className={styles["registration-form__input"]}
                  id="bus"
                  type="text"
                  name="bus"
                  placeholder="Bijv. C12"
                  value={formData.bus}
                  onChange={handleChange}
                />
              </div>
              <div className={styles["registration-form__field"]}>
                <label
                  htmlFor="postalCode"
                  className={styles["registration-form__label"]}
                >
                  Postcode*
                </label>
                <input
                  className={styles["registration-form__input"]}
                  id="postalCode"
                  type="text"
                  name="postalCode"
                  placeholder="Bijv. 1000"
                  required
                  value={formData.postalCode}
                  onChange={handleChange}
                />
              </div>
              <div className={styles["registration-form__field"]}>
                <label
                  htmlFor="city"
                  className={styles["registration-form__label"]}
                >
                  Gemeente*
                </label>
                <input
                  className={styles["registration-form__input"]}
                  id="city"
                  type="text"
                  name="city"
                  placeholder="Bijv. Brussel"
                  required
                  value={formData.city}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* CONTACT PERSON SECTION */}
            <div className={styles["registration-form__field"]}>
              <label className={styles["registration-form__label"]}>
                Contactpersoon toevoegen
              </label>
              <input
                type="checkbox"
                name="addContactPerson"
                checked={formData.addContactPerson}
                onChange={handleCheckboxChange}
              />
            </div>
            {formData.addContactPerson && (
              <>
                <h3 className={styles["registration-form__subheading"]}>
                  Contactpersoongegevens
                </h3>
                <div className={styles["registration-form__contacts"]}>
                  <div className={styles["registration-form__field"]}>
                    <label
                      htmlFor="cpFirstName"
                      className={styles["registration-form__label"]}
                    >
                      Voornaam*
                    </label>
                    <input
                      className={styles["registration-form__input"]}
                      id="cpFirstName"
                      type="text"
                      name="cpFirstName"
                      placeholder="Voornaam van de contactpersoon"
                      required
                      value={formData.cpFirstName}
                      onChange={handleChange}
                    />
                  </div>
                  <div className={styles["registration-form__field"]}>
                    <label
                      htmlFor="cpLastName"
                      className={styles["registration-form__label"]}
                    >
                      Naam*
                    </label>
                    <input
                      className={styles["registration-form__input"]}
                      id="cpLastName"
                      type="text"
                      name="cpLastName"
                      placeholder="Naam van de contactpersoon"
                      required
                      value={formData.cpLastName}
                      onChange={handleChange}
                    />
                  </div>
                  <div className={styles["registration-form__field"]}>
                    <label
                      htmlFor="cpEmail"
                      className={styles["registration-form__label"]}
                    >
                      E-mail*
                    </label>
                    <input
                      className={styles["registration-form__input"]}
                      id="cpEmail"
                      type="email"
                      name="cpEmail"
                      placeholder="E-mailadres van de contactpersoon"
                      required
                      value={formData.cpEmail}
                      onChange={handleChange}
                    />
                  </div>
                  <div className={styles["registration-form__field"]}>
                    <label
                      htmlFor="cpPhoneNumber"
                      className={styles["registration-form__label"]}
                    >
                      Telefoonnummer*
                    </label>
                    <input
                      className={styles["registration-form__input"]}
                      id="cpPhoneNumber"
                      type="tel"
                      name="cpPhoneNumber"
                      placeholder="+(landcode) 123 456 789"
                      required
                      value={formData.cpPhoneNumber}
                      onChange={handleChange}
                    />
                  </div>
                  <div className={styles["registration-form__field"]}>
                    <label className={styles["registration-form__label"]}>
                      Adres van de student gebruiken
                    </label>
                    <input
                      type="checkbox"
                      name="useStudentAddress"
                      checked={formData.useStudentAddress}
                      onChange={handleCheckboxChange}
                    />
                  </div>
                  {!formData.useStudentAddress && (
                    <>
                      <div className={styles["registration-form__field"]}>
                        <label
                          htmlFor="cpStreet"
                          className={styles["registration-form__label"]}
                        >
                          Straat*
                        </label>
                        <input
                          className={styles["registration-form__input"]}
                          id="cpStreet"
                          type="text"
                          name="cpStreet"
                          placeholder="Straat van de contactpersoon"
                          required
                          value={formData.cpStreet}
                          onChange={handleChange}
                        />
                      </div>
                      <div className={styles["registration-form__field"]}>
                        <label
                          htmlFor="cpHouseNumber"
                          className={styles["registration-form__label"]}
                        >
                          Huisnummer*
                        </label>
                        <input
                          className={styles["registration-form__input"]}
                          id="cpHouseNumber"
                          type="text"
                          name="cpHouseNumber"
                          placeholder="Huisnummer van de contactpersoon"
                          required
                          value={formData.cpHouseNumber}
                          onChange={handleChange}
                        />
                      </div>
                      <div className={styles["registration-form__field"]}>
                        <label
                          htmlFor="cpBus"
                          className={styles["registration-form__label"]}
                        >
                          Bus
                        </label>
                        <input
                          className={styles["registration-form__input"]}
                          id="cpBus"
                          type="text"
                          name="cpBus"
                          placeholder="Bus van de contactpersoon (optioneel)"
                          value={formData.cpBus}
                          onChange={handleChange}
                        />
                      </div>
                      <div className={styles["registration-form__field"]}>
                        <label
                          htmlFor="cpPostalCode"
                          className={styles["registration-form__label"]}
                        >
                          Postcode*
                        </label>
                        <input
                          className={styles["registration-form__input"]}
                          id="cpPostalCode"
                          type="text"
                          name="cpPostalCode"
                          placeholder="Postcode van de contactpersoon"
                          required
                          value={formData.cpPostalCode}
                          onChange={handleChange}
                        />
                      </div>
                      <div className={styles["registration-form__field"]}>
                        <label
                          htmlFor="cpCity"
                          className={styles["registration-form__label"]}
                        >
                          Gemeente*
                        </label>
                        <input
                          className={styles["registration-form__input"]}
                          id="cpCity"
                          type="text"
                          name="cpCity"
                          placeholder="Gemeente van de contactpersoon"
                          required
                          value={formData.cpCity}
                          onChange={handleChange}
                        />
                      </div>
                    </>
                  )}
                </div>
              </>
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
