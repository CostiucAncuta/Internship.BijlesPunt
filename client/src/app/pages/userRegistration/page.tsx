"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import styles from "./page.module.scss";
import { createStudent } from "../../api/studentsApi";
import { createContactPerson } from "../../api/contactPersonsApi";
import ContactPerson from "../../components/ContactPerson/ContactPerson";

export default function UserRegistration() {
  const router = useRouter();
  const birthdateRef = useRef(null);
  const [showContactPerson, setShowContactPerson] = useState(false);
  const [backendValidationFailed, setBackendValidationFailed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState({
    student: {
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
    },

    contactPerson: {
      firstName: "",
      lastName: "",
      email: "",
      phoneNumber: "",
      street: "",
      houseNumber: "",
      bus: "",
      postalCode: "",
      city: "",
    },
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    let formattedValue = value;

    if (name === "phoneNumber") {
      formattedValue = formatPhoneNumber(value);
    }

    setFormData((prevFormData) => ({
      ...prevFormData,
      student: {
        ...prevFormData.student,
        [name]: formattedValue,
      },
    }));
    // Clear validation error when user types
    setErrors((prevErrors) => {
      const updateErrors = { ...prevErrors };
      delete updateErrors[name];
      return updateErrors;
    });

    //Reset backend validation failure if user is correcting an error
    setBackendValidationFailed(false);
  };

  const validateForm = () => {
    let validationErrors: Record<string, string> = {};

    if (
      !formData.student.postalCode ||
      !/^\d{4}$/.test(formData.student.postalCode)
    ) {
      validationErrors["postalCode"] = "Ongeldige postcode. Gebruik 4 cijfers.";
    }

    if (
      !formData.student.email ||
      !/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(formData.student.email)
    ) {
      validationErrors["studentEmail"] =
        "Ongeldig e-mailadres voor de student.";
    }

    if (
      showContactPerson &&
      (!formData.contactPerson.email ||
        !/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(
          formData.contactPerson.email
        ))
    ) {
      validationErrors["contactPersonEmail"] =
        "Ongeldig e-mailadres voor de contactpersoon.";
    }
    if (
      !showContactPerson &&
      !formData.student.email &&
      !formData.student.phoneNumber
    ) {
      validationErrors.student =
        "E-mailadres van de student en Telefoonnummer zijn verplicht.";
    }
    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0; // Returns true if no errors
  };

  const cleanPhoneNumber = (phone: string) => phone.replace(/\s+/g, "");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Clear previous backend validation state
    setBackendValidationFailed(false);

    if (!validateForm()) return;

    try {
      let response;

      const studentData = {
        ...formData.student,
        phoneNumber: cleanPhoneNumber(formData.student.phoneNumber), // Тут очищаємо номер
      };

      if (showContactPerson) {
        const contactPersonId = await createContactPerson(
          formData.contactPerson
        );
        response = await createStudent(studentData, contactPersonId);
      } else {
        response = await createStudent(studentData);
      }

      router.push("/");
    } catch (error: any) {
      console.error("Error submitting the form:", error);

      // If backend returns validation errors
      if (error.response && error.response.data && error.response.data.errors) {
        const backendErrors: Record<string, string> = {};

        error.response.data.errors.forEach(
          (err: { path: string; msg: string }) => {
            backendErrors[err.path] = err.msg; // Store errors using field names
          }
        );

        setErrors(backendErrors); // Update state with backend validation errors
      }
    }
  };

  useEffect(() => {
    if (!showContactPerson) {
      setFormData((prevFormData) => ({
        ...prevFormData,
        contactPerson: {
          firstName: "",
          lastName: "",
          email: "",
          phoneNumber: "",
          street: "",
          houseNumber: "",
          bus: "",
          postalCode: "",
          city: "",
        },
      }));
    }
  }, [showContactPerson]);

  useEffect(() => {
    if (birthdateRef.current) {
      const today = new Date().toISOString().split("T")[0];
      birthdateRef.current.max = today;
    }
  }, []);

  const formatPhoneNumber = (value: string) => {
    // Видаляємо всі символи, крім цифр та "+"
    let cleanValue = value.replace(/\s+/g, "").replace(/[^0-9+]/g, "");

    if (cleanValue.startsWith("+32") && cleanValue.length > 3) {
      // Формат для бельгійського номера: +32 123 45 67 89
      return cleanValue.replace(
        /^(\+32)(\d{3})(\d{2})?(\d{2})?(\d{2})?$/,
        (_, p1, p2, p3, p4, p5) =>
          [p1, p2, p3, p4, p5].filter(Boolean).join(" ")
      );
    }
    return cleanValue; // Якщо номер не +32 або не підходить, просто повертаємо як є
  };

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
                value={formData.student.firstName}
                onChange={handleInputChange}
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
                value={formData.student.lastName}
                onChange={handleInputChange}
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
                value={formData.student.birthDate}
                onChange={handleInputChange}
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
                value={formData.student.school}
                onChange={handleInputChange}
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
                value={formData.student.studyYear}
                onChange={handleInputChange}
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
                value={formData.student.studyField}
                onChange={handleInputChange}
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
                name="notes"
                value={formData.student.notes}
                onChange={handleInputChange}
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
                  value={formData.student.email}
                  onChange={handleInputChange}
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
                  value={formData.student.phoneNumber}
                  onChange={handleInputChange}
                  placeholder="+(landcode) XXX XXX XXX"
                  pattern="^\+[0-9]{1,3}[0-9]{3}[0-9]{3}[0-9]{3}$"
                  title="Voer het nummer in het formaat + (landcode) XXX XXX XXX in"
                />
              </div>
              {errors.student && (
                <p
                  style={{
                    color: "red",
                    marginLeft: "40px",
                    marginTop: "10px",
                  }}
                >
                  {errors.student}
                </p>
              )}
            </div>
            <h3 className={styles["registration-form__subheading"]}>Adres</h3>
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
                  value={formData.student.postalCode}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className={styles["registration-form__field"]}>
                <label
                  className={styles["registration-form__label"]}
                  htmlFor="gemeente"
                >
                  Gemeente
                </label>
                <input
                  className={styles["registration-form__input"]}
                  id="gemeente"
                  type="text"
                  name="city"
                  value={formData.student.city}
                  onChange={handleInputChange}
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
                  value={formData.student.street}
                  onChange={handleInputChange}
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
                    value={formData.student.houseNumber}
                    onChange={handleInputChange}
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
                    value={formData.student.bus}
                    onChange={handleInputChange}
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
                student={formData.student}
                contactPerson={formData.contactPerson}
                setFormData={setFormData}
                onSubmit={onSubmit}
              />
            )}
          </div>
          <div className={styles["registration-form__button-wrapper"]}>
            <button
              className={styles["registration-form__button"]}
              type="submit"
              disabled={
                Object.keys(errors).length > 0 || backendValidationFailed
              } // Disable if errors exist
            >
              Registreren
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
