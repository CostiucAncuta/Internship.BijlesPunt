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
  const [phoneError, setPhoneError] = useState("");

  // State to hold validation errors
  const [errors, setErrors] = useState<{ student?: string }>({});

  const validatePhoneNumber = (value: string) => {
    const phoneRegex = /^\+32\d{9}$/; // Дозволяє лише +32 і рівно 9 цифр після нього
    return phoneRegex.test(value.replace(/\s+/g, ""));
  };

  const formatPhoneNumber = (value: string) => {
    // Видаляємо всі символи, крім цифр та "+"
    let cleanValue = value.replace(/\s+/g, "").replace(/[^0-9+]/g, "");

    if (cleanValue.startsWith("+32")) {
      cleanValue = cleanValue.slice(0, 12); // Обмежуємо довжину +32 + 9 цифр (12 символів)

      if (cleanValue.length > 3) {
        return cleanValue.replace(
          /^(\+32)(\d{3})(\d{2})?(\d{2})?(\d{2})?$/,
          (_, p1, p2, p3, p4, p5) =>
            [p1, p2, p3, p4, p5].filter(Boolean).join(" ")
        );
      }
    }
    return cleanValue; // Якщо номер не +32 або не підходить, просто повертаємо як є
  };

  // const formatPhoneNumber = (value: string) => {
  //   const numbers = value.replace(/\D/g, ""); // Видаляємо все, крім цифр
  //   if (numbers.startsWith("32")) {
  //     value = "+32" + numbers.slice(2); // Переконуємося, що номер починається з +32
  //   }
  //   if (numbers.length > 3) {
  //     return `${value.slice(0, 3)} ${value.slice(3, 6)} ${value.slice(
  //       6,
  //       8
  //     )} ${value.slice(8, 10)}`;
  //   }
  //   return value;
  // };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (name === "phoneNumber") {
      const formattedValue = formatPhoneNumber(value);
      setFormData((prev) => ({
        ...prev,
        student: {
          ...prev.student,
          [name]: formattedValue,
        },
      }));

      if (!validatePhoneNumber(formattedValue)) {
        setPhoneError(
          "Het telefoonnummer moet beginnen met +32 en precies 9 cijfers bevatten"
        );
      } else {
        setPhoneError("");
      }
    } else {
      setFormData((prev) => ({
        ...prev,
        student: {
          ...prev.student,
          [name]: value,
        },
      }));
    }
  };

  const validateForm = () => {
    let validationErrors: { student?: string } = {};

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

    if (!validateForm()) return;

    try {
      const studentData = {
        ...formData.student,
        phoneNumber: cleanPhoneNumber(formData.student.phoneNumber), // Тут очищаємо номер
      };

      if (showContactPerson) {
        const contactPersonId = await createContactPerson(
          formData.contactPerson
        );
        await createStudent(studentData, contactPersonId);
      } else {
        await createStudent(studentData);
      }

      router.push("/");
    } catch (error) {
      console.error("Error submitting the form:", error);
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
                {phoneError && (
                  <p className={styles["registration-form__error"]}>
                    {phoneError}
                  </p>
                )}
              </div>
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
            >
              Registreren
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
