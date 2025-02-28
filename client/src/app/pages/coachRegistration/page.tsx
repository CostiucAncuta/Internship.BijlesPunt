"use client";

import { useState, useRef, useEffect } from "react";
import Select from "react-select";
import styles from "./page.module.scss";
import { AddButtonIcon } from "@/app/components/Buttons/ButtonIcons";
import { TrashBinIcon } from "@/app/components/Buttons/ButtonIcons";
import { v4 as uuidv4 } from "uuid";

const levels = [
  { value: "Alle niveaus", label: "Alle niveaus" },
  { value: "Lager: alle jaren", label: "Lager: alle jaren" },
  { value: "Middelbaar: alle jaren", label: "Middelbaar: alle jaren" },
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
  const [inputs, setInputs] = useState([
    { id: uuidv4(), selectedOptions: [], filteredLevels: levels },
  ]);
  const birthdateRef = useRef(null);
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [filteredLevels, setFilteredLevels] = useState(levels);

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
      { id: uuidv4(), selectedOptions: [], filteredLevels: levels },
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
          } else if (
            newSelectedOptions?.some(
              (option) => option.value === "Lager: alle jaren"
            )
          ) {
            newFilteredLevels = levels.filter(
              (level) =>
                !level.value.startsWith("Lager") ||
                level.value === "Lager: alle jaren"
            );
          } else if (
            newSelectedOptions?.some(
              (option) => option.value === "Middelbaar: alle jaren"
            )
          ) {
            newFilteredLevels = levels.filter(
              (level) =>
                !level.value.startsWith("Middelbaar") ||
                level.value === "Middelbaar: alle jaren"
            );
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
                placeholder="Voornaam van de coach"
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
                placeholder="Naam van de coach"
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
                ref={birthdateRef}
                required
              />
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
                id="school"
                type="text"
                name="school"
                placeholder="Vul het rijksregisternummer in"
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
                    type="email"
                    name="email"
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
                    placeholder="+(landcode) XXX XXX XXX"
                    pattern="^\+[0-9]{1,3}[0-9]{3}[0-9]{3}[0-9]{3}$"
                    title="Voer het nummer in het formaat + (landcode) XXX XXX XXX in"
                  />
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
    </div>
  );
}
