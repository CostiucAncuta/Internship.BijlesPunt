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

  // State to hold validation errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prevFormData) => ({
      ...prevFormData,
      student: {
        ...prevFormData.student,
        [name]: value,
      },
    }));
    // Clear validation error when user types
    // ✅ Clear only the specific field error
    setErrors((prevErrors) => {
      const updatedErrors = { ...prevErrors };
      delete updatedErrors[name]; // Remove error when user types
      return updatedErrors;
    });

    setBackendValidationFailed(false);
  };

  const validateForm = () => {
    let validationErrors: Record<string, string> = {};

    if (
      !showContactPerson &&
      !formData.student.email &&
      !formData.student.phoneNumber
    ) {
      validationErrors.student =
        "E-mailadres van de student en Telefoonnummer zijn verplicht.";
    }
    if (
      !formData.student.postalCode ||
      !/^\d{4}$/.test(formData.student.postalCode)
    ) {
      validationErrors["postalCode"] = "Ongeldige postcode. Gebruik 4 cijfers.";
    }
    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0; // Returns true if no errors
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // console.log("Form data being sent:", formData);

    // Clear previous backend validation state
    setBackendValidationFailed(false);

    if (!validateForm()) return;

    try {
      let response;
      if (showContactPerson) {
        const contactPersonId = await createContactPerson(
          formData.contactPerson
        );
        response = await createStudent(formData.student, contactPersonId);
      } else {
        response = await createStudent(formData.student);
      }

      router.push("/");
    } catch (error: any) {
      console.error("Error submitting the form:", error);

      // // Check if it's a validation error response from the backend
      // if (error.response && error.response.data && error.response.data.errors) {
      //   const backendErrors: Record<string, string> = {};

      // If backend returns validation errors
      if (error.response?.data?.errors) {
        const backendErrors: Record<string, string> = {};

        error.response.data.errors.forEach(
          (err: { path: string; msg: string }) => {
            backendErrors[err.path] = err.msg; // Store errors using field names
          }
        );

        setErrors(backendErrors); // Update state with backend validation errors
        setBackendValidationFailed(true); // Mark backend validation as failed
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
                {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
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
                {errors.postalcode && (
                  <p style={{ color: "red" }}>{errors.postalCode}</p>
                )}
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

            {/* Show a message if the button is disabled */}
            {Object.keys(errors).length > 0 && (
              <p style={{ color: "red", marginTop: "5px" }}>
                Corrigeer de fouten voordat u zich registreert.
              </p>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
