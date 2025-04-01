"use client";

import { useState, useRef, useEffect } from "react";
import { createCoach } from "@/app/api/coachesApi";
import { useRouter } from "next/navigation";
import Select from "react-select";
import styles from "./page.module.scss";
import {
  AddButtonIcon,
  TrashBinIcon,
} from "@/app/components/Buttons/ButtonIcons";
import { v4 as uuidv4 } from "uuid";
import jwt from "jsonwebtoken";
import { useCoachValidation } from "@/app/hooks/useCoachValidation";

const levels = [
  { value: "Alle niveaus", label: "Alle niveaus" },
  {
    value: "Lager: 1ste en 2de leerjaar",
    label: "Lager: 1ste en 2de leerjaar",
  },
  { value: "Lager: 3de en 4de leerjaar", label: "Lager: 3de en 4de leerjaar" },
  { value: "Lager: 5de en 6de leerjaar", label: "Lager: 5de en 6de leerjaar" },
  { value: "Middelbaar: 1ste graad", label: "Middelbaar: 1ste graad" },
  { value: "Middelbaar: 2de graad", label: "Middelbaar: 2de graad" },
  { value: "Middelbaar: 3de graad", label: "Middelbaar: 3de graad" },
  { value: "Bachelor", label: "Bachelor" },
  { value: "Master", label: "Master" },
];

const subjects = [
  { value: "Wiskunde", label: "Wiskunde" },
  { value: "Chemie", label: "Chemie" },
  { value: "Fysica", label: "Fysica" },
  { value: "Informatica / ICT", label: "Informatica / ICT" },
  { value: "Economie", label: "Economie" },
  { value: "Nederlands", label: "Nederlands" },
  { value: "Frans", label: "Frans" },
  { value: "Engels", label: "Engels" },
  { value: "Duits", label: "Duits" },
  { value: "Latijn", label: "Latijn" },
  { value: "Biologie", label: "Biologie" },
  { value: "Geschiedenis", label: "Geschiedenis" },
  { value: "Aardrijkskunde", label: "Aardrijkskunde" },
  { value: "Algemeen", label: "Algemeen" },
];

const customStyles = {
  control: (provided) => ({
    ...provided,
    fontFamily: "Cuprum, sans-serif",
    fontSize: "22px",
    color: "#f9f9f9",
    backgroundColor: "#FF9900",
    border: "none",
    borderBottom: "1px solid #f9f9f9",
    borderRadius: "none",
    outline: "none",
    width: "100%",
    height: "auto",
    minHeight: "40px",
  }),
  placeholder: (provided) => ({
    ...provided,
    color: "#f5f5f5",
    opacity: 0.5,
  }),
  singleValue: (provided) => ({
    ...provided,
    color: "#f9f9f9",
  }),
  option: (provided, state) => ({
    ...provided,
    backgroundColor: state.isSelected
      ? "orange"
      : state.isFocused
      ? "#ffcc80"
      : provided.backgroundColor,
    color: state.isSelected ? "#f9f9f9" : provided.color,
  }),
  multiValue: (provided) => ({
    ...provided,
    backgroundColor: "#3A6379",
    color: "#f9f9f9",
  }),
  multiValueLabel: (provided) => ({
    ...provided,
    color: "#f9f9f9",
  }),
  multiValueRemove: (provided) => ({
    ...provided,
    color: "#f9f9f9",
    ":hover": {
      backgroundColor: "#3C4858",
      color: "#FF9900",
    },
  }),
  menu: (provided) => ({
    ...provided,
    backgroundColor: "#f9f9f9",
    color: "#3C4858",
    fontSize: "18px",
    position: "relative",
    zIndex: 1,
  }),
  menuList: (provided) => ({
    ...provided,
    padding: 0,
  }),
};

export default function CoachRegistration() {
  const router = useRouter();
  const { errors, validateForm, setErrors } = useCoachValidation(); // Add validation hook
  const [backendValidationFailed, setBackendValidationFailed] = useState(false); // Add state for backend validation
  const [inputs, setInputs] = useState([
    {
      id: uuidv4(),
      selectedOptions: [],
      filteredLevels: levels,
      subject: null,
    },
  ]);
  const birthdateRef = useRef(null);
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [filteredLevels, setFilteredLevels] = useState(levels);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    birthDate: "",
    socialSecurityNumber: "",
    notes: "",
    subject: "",
    educationalLevel: "",
    email: "",
    phoneNumber: "",
    street: "",
    houseNumber: "",
    postalCode: "",
    city: "",
    bus: "",
  });

  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const accessToken = sessionStorage.getItem("accessToken");

    if (!accessToken) {
      router.push("/pages/LogIn");
      return;
    }

    const decoded = jwt.decode(accessToken) as jwt.JwtPayload;

    if (decoded.role !== "ADMIN") {
      console.log("Not admin, redirecting...");
      router.push("pages/Unauthorized");
    } else {
      console.log("Admin, continuing...");
      setIsAdmin(true);
    }
  }, [router]);

  useEffect(() => {
    if (birthdateRef.current) {
      const today = new Date().toISOString().split("T")[0];
      birthdateRef.current.max = today;
    }
  }, []);

  const addInput = () => {
    const uniqueInputs = [...new Set(inputs)];
    setInputs([
      ...uniqueInputs,
      {
        id: uuidv4(),
        selectedOptions: [],
        filteredLevels: levels,
        subject: null,
      },
    ]);
  };

  const removeInput = (id) => {
    console.log("Removing input with id:", id); // Додано для налагодження
    if (inputs.length > 1) {
      const updatedInputs = inputs.filter((input) => input.id !== id);
      setInputs(updatedInputs);
      console.log("Updated inputs:", updatedInputs);
    } else {
      console.log("Cannot remove the last input field.");
    }
  };

  useEffect(() => {
    setErrors((prevErrors) => {
      const newErrors = { ...prevErrors };

      // Check for duplicates only if there are any subjects selected
      const subjectsWithValues = inputs
        .filter((input) => input.subject)
        .map((input) => input.subject?.value);

      if (subjectsWithValues.length > 0) {
        const uniqueSubjects = new Set(subjectsWithValues);
        if (subjectsWithValues.length !== uniqueSubjects.size) {
          newErrors.duplicateSubject =
            "Een vak kan niet meerdere keren worden toegevoegd.";
        } else {
          delete newErrors.duplicateSubject;
        }
      }

      // Check if there's at least one valid subject-level combination
      const hasValidSubjectLevel = inputs.some(
        (input) => input.subject && input.selectedOptions.length > 0
      );

      // Only delete the error if a valid combination exists
      if (hasValidSubjectLevel) {
        delete newErrors.subjects;
      }

      return newErrors;
    });
  }, [inputs]);

  // Update the subject change handler
  const handleSubjectChange = (id: string, selected: any) => {
    const updatedInputs = inputs.map((inp) => {
      if (inp.id === id) {
        return {
          ...inp,
          subject: selected,
        };
      }
      return inp;
    });
    setInputs(updatedInputs);
  };

  const handleChange = (id, selected) => {
    setInputs(
      inputs.map((input) => {
        if (input.id === id) {
          const newSelectedOptions = selected;

          let newFilteredLevels = levels;
          if (
            newSelectedOptions?.some(
              (option) => option.value === "Alle niveaus"
            )
          ) {
            newFilteredLevels = [
              { value: "Alle niveaus", label: "Alle niveaus" },
            ];
          }

          return {
            ...input,
            selectedOptions: newSelectedOptions,
            filteredLevels: newFilteredLevels,
          };
        }
        return input;
      })
    );
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let updatedValue = value;

    if (name === "phoneNumber") {
      updatedValue = value.replace(/[^0-9+]/g, "");
      if (updatedValue.length > 15) return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: updatedValue,
    }));

    // Clear specific field errors
    setErrors((prevErrors) => {
      const updatedErrors = { ...prevErrors };
      delete updatedErrors[name];

      // Clear contact error if either email or phone is provided
      if (
        (name === "email" || name === "phoneNumber") &&
        (formData.email || formData.phoneNumber)
      ) {
        delete updatedErrors.contact;
      }

      return updatedErrors;
    });

    setBackendValidationFailed(false);
  };

  const formatRijksregister = (value: string) => {
    // Видаляємо всі нецифрові символи
    let digitsOnly = value.replace(/\D/g, "");

    // Обмежуємо довжину до 11 цифр
    if (digitsOnly.length > 11) {
      digitsOnly = digitsOnly.slice(0, 11);
    }

    // Форматуємо як YY.MM.DD-XXX.XX
    let formatted = "";
    if (digitsOnly.length > 0) formatted += digitsOnly.slice(0, 2);
    if (digitsOnly.length > 2) formatted += "." + digitsOnly.slice(2, 4);
    if (digitsOnly.length > 4) formatted += "." + digitsOnly.slice(4, 6);
    if (digitsOnly.length > 6) formatted += "-" + digitsOnly.slice(6, 9);
    if (digitsOnly.length > 9) formatted += "." + digitsOnly.slice(9, 11);

    return formatted;
  };

  const validateRijksregister = (value: string) => {
    const regex = /^\d{2}\.\d{2}\.\d{2}-\d{3}\.\d{2}$/;
    if (!regex.test(value)) return "Ongeldig formaat (bijv. 96.07.15-721.13)";

    const digitsOnly = value.replace(/\D/g, "");
    const birthDate = `19${digitsOnly.slice(0, 2)}-${digitsOnly.slice(
      2,
      4
    )}-${digitsOnly.slice(4, 6)}`;

    if (isNaN(Date.parse(birthDate))) return "Ongeldige geboortedatum";

    return "";
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    const cursorPosition = e.target.selectionStart || 0;

    const digitsBeforeFormat = formData.socialSecurityNumber.replace(
      /\D/g,
      ""
    ).length;
    const formattedValue = formatRijksregister(rawValue);
    const digitsAfterFormat = formattedValue.replace(/\D/g, "").length;

    setFormData((prev) => ({ ...prev, socialSecurityNumber: formattedValue }));

    const error = validateRijksregister(formattedValue);
    setErrors((prev) => ({ ...prev, socialSecurityNumber: error }));

    // Відновлення позиції курсора після додавання точок і дефісів
    setTimeout(() => {
      let newCursorPos =
        cursorPosition + (digitsAfterFormat - digitsBeforeFormat);
      e.target.setSelectionRange(newCursorPos, newCursorPos);
    }, 0);
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBackendValidationFailed(false);

    if (!validateForm(formData, inputs)) {
      return;
    }

    try {
      const coachData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        birthDate: formData.birthDate,
        socialSecurityNumber: formData.socialSecurityNumber,
        notes: formData.notes,
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        street: formData.street,
        houseNumber: formData.houseNumber,
        postalCode: formData.postalCode,
        city: formData.city,
        bus: formData.bus,
        subjectsAndLevels: inputs
          .filter((input) => input.subject && input.selectedOptions.length > 0)
          .flatMap((input) =>
            // For each subject, create an array of objects with that subject and each selected level
            input.selectedOptions.map((level) => ({
              subject: input.subject.value,
              educationalLevel: level.value,
            }))
          ),
      };

      console.log("Sending coach data:", coachData);

      const result = await createCoach(coachData);
      if (result) {
        // Reset form and redirect
        setFormData({
          firstName: "",
          lastName: "",
          birthDate: "",
          socialSecurityNumber: "",
          notes: "",
          subject: "",
          educationalLevel: "",
          email: "",
          phoneNumber: "",
          street: "",
          houseNumber: "",
          postalCode: "",
          city: "",
          bus: "",
        });
        setInputs([
          {
            id: uuidv4(),
            selectedOptions: [],
            filteredLevels: levels,
            subject: null,
          },
        ]);
        alert("Succesvol geregistreerde coach!");
      }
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
                value={formData.firstName}
                onChange={handleInputChange}
                placeholder="Voornaam van de coach"
              />
              {errors && errors.firstName && (
                <p className={styles["no-access"]}>{errors.firstName}</p>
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
                value={formData.lastName}
                onChange={handleInputChange}
                placeholder="Naam van de coach"
              />
              {errors && errors.lastName && (
                <p className={styles["no-access"]}>{errors.lastName}</p>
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
                value={formData.birthDate}
                onChange={handleInputChange}
                ref={birthdateRef}
                value={formData.birthDate}
                onChange={handleInputChange}
              />
              {errors && errors.birthDate && (
                <p className={styles["no-access"]}>{errors.birthDate}</p>
              )}
            </div>
            <div className={styles["registration-form__field"]}>
              <label
                className={styles["registration-form__label"]}
                htmlFor="school"
              >
                Rijksregisternummer
              </label>
              <input
                className={styles["registration-form__input"]}
                id="socialSecurityNumber"
                type="text"
                name="socialSecurityNumber"
                value={formData.socialSecurityNumber}
                onChange={handleNumberChange}
                placeholder="Vul het rijksregisternummer in"
              />
              {errors && errors.socialSecurityNumber && (
                <p className={styles["no-access"]}>
                  {errors.socialSecurityNumber}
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
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                placeholder="Als u nog iets wilt toevoegen..."
              ></textarea>
            </div>
          </div>
        </div>
        <div className={styles["registration-form__right-side"]}>
          <div className={styles["registration-form__right-content"]}>
            <div className={styles["registration-form__level"]}>
              <h2 className={styles["registration-form__heading"]}>Vakken</h2>
              <div className={styles["registration-form__right-education"]}>
                {inputs.map((input) => (
                  <div
                    key={input.id}
                    className={styles["registration-form__field"]}
                  >
                    <div className={styles["registration-form__field-select"]}>
                      <label
                        className={styles["registration-form__label"]}
                        htmlFor="vak"
                      >
                        Vak
                      </label>
                      <Select
                        className={styles["registration-form__input"]}
                        options={subjects}
                        isMulti={false}
                        value={input.subject}
                        onChange={(selected) =>
                          handleSubjectChange(input.id, selected)
                        }
                        styles={{
                          menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                        }}
                        menuPortalTarget={document.body}
                        styles={customStyles}
                        placeholder="--Kies een vak--"
                      />
                    </div>
                    <div className={styles["registration-form__field-select"]}>
                      <label
                        className={styles["registration-form__label"]}
                        htmlFor="studiegebied"
                      >
                        Onderwijsniveau
                      </label>
                      <Select
                        className={styles["registration-form__input"]}
                        options={input.filteredLevels}
                        value={input.selectedOptions}
                        onChange={(selected) =>
                          handleChange(input.id, selected)
                        }
                        isMulti
                        styles={{
                          menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                        }}
                        menuPortalTarget={document.body}
                        styles={customStyles}
                        placeholder="--Kies een niveau--"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className={styles["registration-form__buttons"]}>
                <button
                  className={styles["registration-form__small-btn"]}
                  type="button"
                  onClick={addInput}
                >
                  <AddButtonIcon size={18} fill="#FF9900" />
                </button>
                {inputs.length > 1 && (
                  <button
                    className={styles["registration-form__small-btn"]}
                    type="button"
                    onClick={() => removeInput(inputs[inputs.length - 1].id)} // Видаляє останній рядок
                  >
                    <TrashBinIcon size={18} fill="#FF9900" />
                  </button>
                )}
              </div>
              {errors && errors.duplicateSubject && (
                <p
                  className={styles["no-access"]}
                  style={{
                    marginLeft: "40px",
                    marginTop: "10px",
                    marginRight: "40px",
                  }}
                >
                  {errors.duplicateSubject}
                </p>
              )}
              {errors && errors.subjects && (
                <p
                  className={styles["no-access"]}
                  style={{
                    marginLeft: "40px",
                    marginTop: "10px",
                    marginRight: "40px",
                  }}
                >
                  {errors.subjects}
                </p>
              )}
            </div>
            <div className={styles["registration-form__contact-info"]}>
              <h2 className={styles["registration-form__heading"]}>
                Contactgegevens
              </h2>
              <div className={styles["registration-form__contact"]}>
                <div className={styles["registration-form__field"]}>
                  <label
                    className={styles["registration-form__label"]}
                    htmlFor="email"
                  >
                    E-mailadres van de coach
                  </label>
                  <input
                    className={styles["registration-form__input"]}
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Uw email"
                  />
                  {errors && errors.email && (
                    <p className={styles["no-access"]}>{errors.email}</p>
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
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    placeholder="+(landcode) XXX XXX XXX"
                    // pattern="[0-9+]*"
                    maxLength={15}
                  />
                </div>
                {errors && errors.contact && (
                  <p
                    className={styles["no-access"]}
                    style={{
                      marginLeft: "40px",
                      marginTop: "10px",
                      marginRight: "40px",
                    }}
                  >
                    {errors.contact}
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
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleInputChange}
                    placeholder="Postcode"
                  />
                  {errors && errors.postalCode && (
                    <p className={styles["no-access"]}>{errors.postalCode}</p>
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
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="bijv. Brussel"
                  />
                  {errors && errors.city && (
                    <p className={styles["no-access"]}>{errors.city}</p>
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
                    value={formData.street}
                    onChange={handleInputChange}
                    placeholder="bijv. Grotestraat"
                  />
                  {errors && errors.street && (
                    <p className={styles["no-access"]}>{errors.street}</p>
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
                      name="houseNumber"
                      value={formData.houseNumber}
                      onChange={handleInputChange}
                      placeholder="bijv. 31"
                    />
                    {errors && errors.houseNumber && (
                      <p className={styles["no-access"]}>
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
                      name="bus"
                      value={formData.bus}
                      onChange={handleInputChange}
                      placeholder="bijv. C24"
                    />
                  </div>
                </div>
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
    </main>
  );
}
