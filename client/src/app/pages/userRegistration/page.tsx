"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import styles from "./page.module.scss";
import { createStudent } from "../../api/studentsApi";
import { createContactPerson } from "../../api/contactPersonsApi";
import ContactPerson from "../../components/ContactPerson/ContactPerson";
import jwt from "jsonwebtoken";
import { useValidation } from "@/app/hooks/useValidation";
import jwt from "jsonwebtoken";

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

  // Use custom hook for validation
  const { errors, validateForm, setErrors } = useValidation();

  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const accessToken = sessionStorage.getItem("accessToken");

    if (!accessToken) {
    if (!accessToken) {
      router.push("/pages/LogIn");
      return;
    }
    const decoded = jwt.decode(accessToken) as jwt.JwtPayload;

    const decoded = jwt.decode(accessToken) as jwt.JwtPayload;

    if (decoded.role !== "ADMIN") {
      console.log("Not admin, redirecting...");
      router.push("pages/Unauthorized");
      router.push("pages/Unauthorized");
    } else {
      console.log("Admin, continuing...");
      setIsAdmin(true);
    }
  }, [router]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    let updatedValue = value;

    if (name === "phoneNumber") {
      updatedValue = value.replace(/[^0-9+]/g, ""); // Allow only digits and "+"
      if (updatedValue.length > 15) return;
    } // Limit the length to 15 characters

    setFormData((prevFormData) => ({
      ...prevFormData,
      student: {
        ...prevFormData.student,
        [name]: updatedValue,
      },
    }));

    // Clear only the specific field error
    setErrors((prevErrors) => {
      const updatedErrors = { ...prevErrors };

      if (name === "firstName" && formData.student.firstName) {
        delete updatedErrors["firstName"];
      }

      if (name === "lastName" && formData.student.lastName) {
        delete updatedErrors["lastName"];
      }

      if (name === "birthDate" && formData.student.birthDate) {
        delete updatedErrors["birthDate"];
      }

      if (name === "school" && formData.student.school) {
        delete updatedErrors["school"];
      }

      if (name === "studyYear" && formData.student.studyYear) {
        delete updatedErrors["studyYear"];
      }

      if (name === "studyField" && formData.student.studyField) {
        delete updatedErrors["studyField"];
      }

      if (name === "postalCode" && formData.student.postalCode) {
        delete updatedErrors["postalCode"];
      }

      if (name === "city" && formData.student.city) {
        delete updatedErrors["city"];
      }

      if (name === "street" && formData.student.street) {
        delete updatedErrors["street"];
      }

      if (name === "houseNumber" && formData.student.houseNumber) {
        delete updatedErrors["houseNumber"];
      }

      // Remove error if the contact person checkbox is checked
      if (showContactPerson) {
        delete updatedErrors["student"];
        delete updatedErrors["email"];
      }

      // Remove the grouped "student" error when email or phone number is valid
      if (
        (name === "email" || name === "phoneNumber") &&
        (formData.student.email || formData.student.phoneNumber)
      ) {
        delete updatedErrors["student"];
      }

      // Remove email error when it's valid
      if (name === "email" && formData.student.email) {
        delete updatedErrors["email"];
      }

      // Remove postal code error when it's valid
      if (name === "postalCode" && /^\d{4}$/.test(value)) {
        delete updatedErrors["postalCode"];
      }

      return updatedErrors;
    });

    setBackendValidationFailed(false);
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { checked } = e.target;
    setShowContactPerson(checked);

    setErrors((prevErrors) => {
      const updatedErrors = { ...prevErrors };
      if (checked) {
        delete updatedErrors["student"];
      }
      return updatedErrors;
    });
  };


  const validateForm = () => {
    let validationErrors: Record<string, string> = {};

    if (!formData.student.firstName) {
      validationErrors["firstName"] = "Voornaam is verplicht.";
    }

    if (!formData.student.lastName) {
      validationErrors["lastName"] = "Naam is verplicht.";
    }

    if (!formData.student.birthDate) {
      validationErrors["birthDate"] = "Geboortedatum is verplicht.";
    }

    if (!formData.student.school) {
      validationErrors["school"] = "School is verplicht.";
    }

    if (!formData.student.studyYear) {
      validationErrors["studyYear"] = "Studiejaar is verplicht.";
    }

    if (!formData.student.studyField) {
      validationErrors["studyField"] = "Studiegebied is verplicht.";
    }
    // Validate student email if it's provided
    if (
      formData.student.email &&
      !/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z\d.-]+$/.test(formData.student.email)
    ) {
      validationErrors["email"] = "Ongeldig e-mailadres.";
    }

    // Require both student email and phone number only if showContactPerson is false

    if (
      (!showContactPerson &&
        !formData.student.email &&
        !formData.student.phoneNumber) ||
      (!showContactPerson && !formData.student.email) ||
      (!showContactPerson && !formData.student.phoneNumber)
    ) {
      validationErrors.student =
        "E-mailadres en telefoonnummer zijn verplicht.";
    }

    // If a contact person is provided, validate their email
    if (showContactPerson && formData.contactPerson.email) {
      if (
        !/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z\d.-]+$/.test(
          formData.contactPerson.email
        )
      ) {
        validationErrors["contactPersonEmail"] =
          "Ongeldig e-mailadres voor de contactpersoon.";
      }
    }

    if (showContactPerson && !formData.contactPerson.firstName) {
      validationErrors["contactPersonFirstName"] = "Voornaam is verplicht.";
    }

    if (showContactPerson && !formData.contactPerson.email) {
      validationErrors["contactPersonEmail"] = "E-mail is verplicht.";
    }

    // Validate student postal code

    if (!formData.student.postalCode) {
      validationErrors["postalCode"] = "Postcode is verplicht.";
    }

    if (
      formData.student.postalCode &&
      !/^\d{4}$/.test(formData.student.postalCode)
    ) {
      validationErrors["postalCode"] = "Postcode moet uit 4 cijfers bestaan.";
    }

    if (!formData.student.city) {
      validationErrors["city"] = "Gemeente is verplicht.";
    }

    if (!formData.student.street) {
      validationErrors["street"] = "Straat is verplicht.";
    }

    if (!formData.student.houseNumber) {
      validationErrors["houseNumber"] = "Huisnummer is verplicht.";
    }

    if (showContactPerson || !formData.contactPerson.firstName) {
      validationErrors["firstName"] =
        "Voornaam van de contactpersoon is verplicht.";
    }

    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // console.log("Submitting data:", formData);

    // Clear previous backend validation state
    setBackendValidationFailed(false);

    if (!validateForm(formData, showContactPerson)) return;

    try {
      let response;

      const studentData = {
        ...formData.student,
      };

      if (showContactPerson) {
        const contactPersonId = await createContactPerson(
          formData.contactPerson
        );
        response = await createStudent(studentData, contactPersonId);
      } else {
        response = await createStudent(studentData);
      }

      alert("Succesvol geregistreerde student!");
      // router.push("/");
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

  if (isAdmin === null) return <p>Laden...</p>;
  if (!isAdmin)
    return (
      <p className={styles["no-access"]}>
        U heeft geen toegang tot deze pagina.
      </p>
    );

  return (
    <main className={styles.page}>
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
              />
              {errors.firstName && (
                <p
                  style={{
                    color: "red",
                  }}
                >
                  {errors.firstName}
                </p>
              )}
              />
              {errors.firstName && (
                <p
                  style={{
                    color: "red",
                  }}
                >
                  {errors.firstName}
                </p>
              )}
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
              />
              {errors.lastName && (
                <p
                  style={{
                    color: "red",
                  }}
                >
                  {errors.lastName}
                </p>
              )}
              />
              {errors.lastName && (
                <p
                  style={{
                    color: "red",
                  }}
                >
                  {errors.lastName}
                </p>
              )}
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
              />
              {errors.birthDate && (
                <p
                  style={{
                    color: "red",
                  }}
                >
                  {errors.birthDate}
                </p>
              )}
              />
              {errors.birthDate && (
                <p
                  style={{
                    color: "red",
                  }}
                >
                  {errors.birthDate}
                </p>
              )}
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
              />
              {errors.school && (
                <p
                  style={{
                    color: "red",
                  }}
                >
                  {errors.school}
                </p>
              )}
              />
              {errors.school && (
                <p
                  style={{
                    color: "red",
                  }}
                >
                  {errors.school}
                </p>
              )}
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
              />
              {errors.studyYear && (
                <p
                  style={{
                    color: "red",
                  }}
                >
                  {errors.studyYear}
                </p>
              )}
              />
              {errors.studyYear && (
                <p
                  style={{
                    color: "red",
                  }}
                >
                  {errors.studyYear}
                </p>
              )}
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
              />
              {errors.studyField && (
                <p
                  style={{
                    color: "red",
                  }}
                >
                  {errors.studyField}
                </p>
              )}
              />
              {errors.studyField && (
                <p
                  style={{
                    color: "red",
                  }}
                >
                  {errors.studyField}
                </p>
              )}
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
                {errors.email && (
                  <p
                    style={{
                      color: "red",
                    }}
                  >
                    {errors.email}
                  </p>
                )}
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
                />
                {errors.phoneNumber && (
                  <p
                    style={{
                      color: "red",
                    }}
                  >
                    {errors.phoneNumber}
                  </p>
                )}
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
                />
                {errors.postalCode && (
                  <p
                    style={{
                      color: "red",
                    }}
                  >
                    {errors.postalCode}
                  </p>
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
                />
                {errors.city && (
                  <p
                    style={{
                      color: "red",
                    }}
                  >
                    {errors.city}
                  </p>
                )}
                />
                {errors.city && (
                  <p
                    style={{
                      color: "red",
                    }}
                  >
                    {errors.city}
                  </p>
                )}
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
                />
                {errors.street && (
                  <p
                    style={{
                      color: "red",
                    }}
                  >
                    {errors.street}
                  </p>
                )}
                />
                {errors.street && (
                  <p
                    style={{
                      color: "red",
                    }}
                  >
                    {errors.street}
                  </p>
                )}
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
                  />
                  {errors.houseNumber && (
                    <p
                      style={{
                        color: "red",
                      }}
                    >
                      {errors.houseNumber}
                    </p>
                  )}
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
                checked={showContactPerson}
                onChange={handleCheckboxChange}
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
                errors={errors} // Pass errors
                setErrors={setErrors} // Pass setErrors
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
    </main>
  );
}
