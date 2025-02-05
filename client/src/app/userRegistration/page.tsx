"use client";

import { useState, useRef, useEffect } from "react";
import styles from "./page.module.scss";

// This component collects all data and sends it to the backend.
export default function UserRegistration() {
  // State to hold the complete form data.
  const [formData, setFormData] = useState({
    personalData: {
      firstName: "",
      lastName: "",
      birthDate: "",
      school: "",
      studyYear: "",
      studyField: "",
      notes: "",
    },
    studentContact: {
      email: "",
      phoneNumber: "",
      address: {
        street: "",
        houseNumber: "",
        bus: "", // optional
        postalCode: "",
        city: "",
      },
    },
    contactPerson: {
      addContactPerson: false, // Checkbox: add a contact person?
      useStudentAddress: false, // Checkbox: use student’s address for contact person?
      details: {
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
      },
      address: {
        street: "",
        houseNumber: "",
        bus: "", // optional
        postalCode: "",
        city: "",
      },
    },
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
    const updatedValue = type === "checkbox" ? checked : value;

    setFormData((prevData) => {
      // Personal data changes
      if (name in prevData.personalData) {
        return {
          ...prevData,
          personalData: {
            ...prevData.personalData,
            [name]: updatedValue,
          },
        };
      }

      // Student contact changes
      if (name in prevData.studentContact) {
        return {
          ...prevData,
          studentContact: {
            ...prevData.studentContact,
            [name]: updatedValue,
          },
        };
      }

      // Contact person details changes
      if (name in prevData.contactPerson.details) {
        return {
          ...prevData,
          contactPerson: {
            ...prevData.contactPerson,
            details: {
              ...prevData.contactPerson.details,
              [name]: updatedValue,
            },
          },
        };
      }

      // Contact person address changes
      if (name in prevData.contactPerson.address) {
        return {
          ...prevData,
          contactPerson: {
            ...prevData.contactPerson,
            address: {
              ...prevData.contactPerson.address,
              [name]: updatedValue,
            },
          },
        };
      }

      return prevData;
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
    if (formData.contactPerson.useStudentAddress) {
      setFormData((prev) => ({
        ...prev,
        contactPerson: {
          ...prev.contactPerson,
          address: { ...prev.studentContact.address },
        },
      }));
      //reset the fields to blank if useStudentAddress is unchecked
    }
  }, [
    formData.contactPerson.useStudentAddress,
    formData.studentContact.address,
  ]);

  // When the form is submitted, send the data to the backend.
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Determine the appropriate endpoint
    let endpoint;
    const payload: any = { ...formData }; // Prepare payload

    // Choose the correct endpoint and remove unnecessary fields if needed
    if (formData.contactPerson.addContactPerson) {
      endpoint = "http://localhost:3001/contact-persons/userRegistration";

      // Populate payload with contact person details
      payload.contactPersonFirstName = formData.contactPerson.details.firstName;
      payload.contactPersonLastName = formData.contactPerson.details.lastName;
      payload.contactPersonEmail = formData.contactPerson.details.email;
      payload.contactPersonPhoneNumber =
        formData.contactPerson.details.phoneNumber;

      if (formData.contactPerson.useStudentAddress) {
        // Use student address for contact person
        payload.contactPersonStreet = formData.studentContact.address.street;
        payload.contactPersonHouseNumber =
          formData.studentContact.address.houseNumber;
        payload.contactPersonBus = formData.studentContact.address.bus;
        payload.contactPersonPostalCode =
          formData.studentContact.address.postalCode;
        payload.contactPersonCity = formData.studentContact.address.city;
      } else {
        // Use contact person's custom address
        payload.contactPersonStreet = formData.contactPerson.address.street;
        payload.contactPersonHouseNumber =
          formData.contactPerson.address.houseNumber;
        payload.contactPersonBus = formData.contactPerson.address.bus;
        payload.contactPersonPostalCode =
          formData.contactPerson.address.postalCode;
        payload.contactPersonCity = formData.contactPerson.address.city;
      }
    } else {
      endpoint = "http://localhost:3001/students/userRegistration";

      // Remove unnecessary contact person fields from the payload
      delete payload.contactPersonFirstName;
      delete payload.contactPersonLastName;
      delete payload.contactPersonEmail;
      delete payload.contactPersonPhoneNumber;
      delete payload.contactPersonStreet;
      delete payload.contactPersonHouseNumber;
      delete payload.contactPersonBus;
      delete payload.contactPersonPostalCode;
      delete payload.contactPersonCity;
      delete payload.useStudentAddress;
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
          personalData: {
            firstName: "",
            lastName: "",
            birthDate: "",
            school: "",
            studyYear: "",
            studyField: "",
            notes: "",
          },
          studentContact: {
            email: "",
            phoneNumber: "",
            address: {
              street: "",
              houseNumber: "",
              bus: "", // optional
              postalCode: "",
              city: "",
            },
          },
          contactPerson: {
            addContactPerson: false, // Checkbox: add a contact person?
            useStudentAddress: false, // Checkbox: use student’s address for contact person?
            details: {
              firstName: "",
              lastName: "",
              email: "",
              phoneNumber: "",
            },
            address: {
              street: "",
              houseNumber: "",
              bus: "",
              postalCode: "",
              city: "",
            },
          },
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
                value={formData.personalData.firstName}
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
                value={formData.personalData.lastName}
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
                value={formData.personalData.birthDate}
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
                value={formData.personalData.school}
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
                value={formData.personalData.studyYear}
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
                value={formData.personalData.studyField}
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
                value={formData.personalData.notes}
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
                value={formData.studentContact.email}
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
                value={formData.studentContact.phoneNumber}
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
                  value={formData.studentContact.address.street}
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
                  value={formData.studentContact.address.houseNumber}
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
                  value={formData.studentContact.address.bus}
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
                  value={formData.studentContact.address.postalCode}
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
                  value={formData.studentContact.address.city}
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
                checked={formData.contactPerson.addContactPerson}
                onChange={handleCheckboxChange}
              />
            </div>
            {formData.contactPerson.addContactPerson && (
              <>
                <h3 className={styles["registration-form__subheading"]}>
                  Contactpersoongegevens
                </h3>
                <div className={styles["registration-form__contacts"]}>
                  <div className={styles["registration-form__field"]}>
                    <label
                      htmlFor="contactPersonFirstName"
                      className={styles["registration-form__label"]}
                    >
                      Voornaam*
                    </label>
                    <input
                      className={styles["registration-form__input"]}
                      id="contactPersonFirstName"
                      type="text"
                      name="firstName"
                      placeholder="Voornaam van de contactpersoon"
                      required
                      value={formData.contactPerson.details.firstName}
                      onChange={handleChange}
                    />
                  </div>
                  <div className={styles["registration-form__field"]}>
                    <label
                      htmlFor="contactPersonLastName"
                      className={styles["registration-form__label"]}
                    >
                      Naam*
                    </label>
                    <input
                      className={styles["registration-form__input"]}
                      id="contactPersonLastName"
                      type="text"
                      name="lastName"
                      placeholder="Naam van de contactpersoon"
                      required
                      value={formData.contactPerson.details.lastName}
                      onChange={handleChange}
                    />
                  </div>
                  <div className={styles["registration-form__field"]}>
                    <label
                      htmlFor="contactPersonEmail"
                      className={styles["registration-form__label"]}
                    >
                      E-mail*
                    </label>
                    <input
                      className={styles["registration-form__input"]}
                      id="contactPersonEmail"
                      type="email"
                      name="email"
                      placeholder="E-mailadres van de contactpersoon"
                      required
                      value={formData.contactPerson.details.email}
                      onChange={handleChange}
                    />
                  </div>
                  <div className={styles["registration-form__field"]}>
                    <label
                      htmlFor="contactPersonPhoneNumber"
                      className={styles["registration-form__label"]}
                    >
                      Telefoonnummer*
                    </label>
                    <input
                      className={styles["registration-form__input"]}
                      id="contactPersonPhoneNumber"
                      type="tel"
                      name="phoneNumber"
                      placeholder="+(landcode) 123 456 789"
                      required
                      value={formData.contactPerson.details.phoneNumber}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Use Student Address Checkbox */}
                  <div className={styles["registration-form__field"]}>
                    <label className={styles["registration-form__label"]}>
                      Adres van de student gebruiken
                    </label>
                    <input
                      type="checkbox"
                      name="useStudentAddress"
                      checked={formData.contactPerson.useStudentAddress}
                      onChange={handleCheckboxChange}
                    />
                  </div>
                  {/* Conditional Rendering for Custom Contact Address */}
                  {!formData.contactPerson.useStudentAddress && (
                    <>
                      <div className={styles["registration-form__field"]}>
                        <label
                          htmlFor="contactPersonAddressStreet"
                          className={styles["registration-form__label"]}
                        >
                          Straat*
                        </label>
                        <input
                          className={styles["registration-form__input"]}
                          id="contactPersonAddressStreet"
                          type="text"
                          name="contactPersonStreet"
                          placeholder="Straat van de contactpersoon"
                          required
                          value={formData.contactPerson.address.street}
                          onChange={handleChange}
                        />
                      </div>
                      <div className={styles["registration-form__field"]}>
                        <label
                          htmlFor="contactPersonAddressHouseNumber"
                          className={styles["registration-form__label"]}
                        >
                          Nummer*
                        </label>
                        <input
                          className={styles["registration-form__input"]}
                          id="contactPersonAddressStreetNumber"
                          type="text"
                          name="contactPersonStreetNumber"
                          placeholder="Nummer ..."
                          required
                          value={formData.contactPerson.address.houseNumber}
                          onChange={handleChange}
                        />
                      </div>
                      <div className={styles["registration-form__field"]}>
                        <label
                          htmlFor="contactPersonAddressBus"
                          className={styles["registration-form__label"]}
                        >
                          Bus
                        </label>
                        <input
                          className={styles["registration-form__input"]}
                          id="contactPersonAddressBus"
                          type="text"
                          name="contactPersonBus"
                          placeholder="Bus... (optioneel)"
                          value={formData.contactPerson.address.bus}
                          onChange={handleChange}
                        />
                      </div>
                      <div className={styles["registration-form__field"]}>
                        <label
                          htmlFor="contactPersonAddressPostalCode"
                          className={styles["registration-form__label"]}
                        >
                          Postcode*
                        </label>
                        <input
                          className={styles["registration-form__input"]}
                          id="contactPersonAddressPostalCode"
                          type="text"
                          name="contactPersonPostalCode"
                          placeholder="Postcode van de contactpersoon"
                          required
                          value={formData.contactPerson.address.postalCode}
                          onChange={handleChange}
                        />
                      </div>
                      <div className={styles["registration-form__field"]}>
                        <label
                          htmlFor="contactPersonAddressCity"
                          className={styles["registration-form__label"]}
                        >
                          Gemeente*
                        </label>
                        <input
                          className={styles["registration-form__input"]}
                          id="contactPersonAddressCity"
                          type="text"
                          name="contactPersonCity"
                          placeholder="Gemeente van de contactpersoon"
                          required
                          value={formData.contactPerson.address.city}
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
