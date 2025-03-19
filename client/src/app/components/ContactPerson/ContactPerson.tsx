"use client";

import { useState, useEffect } from "react";
import "@/app/globals.scss";

// const formatPhoneNumber = (value: string) => {
//   let cleanValue = value.replace(/\s+/g, "").replace(/[^0-9+]/g, "");

//   if (cleanValue.startsWith("+32") && cleanValue.length > 3) {
//     return cleanValue.replace(
//       /^(\+32)(\d{3})(\d{2})(\d{2})(\d{2})$/,
//       "$1 $2 $3 $4 $5"
//     );
//   }
//   return cleanValue;
// };

// const validatePhoneNumber = (value: string) => {
//   const phoneRegex = /^\+32\d{9}$/; // Дозволяє лише +32 і рівно 9 цифр після нього
//   return phoneRegex.test(value);
// };

export default function ContactPerson({
  contactPerson,
  setFormData,
  student,
  errors,
}: any) {
  const [useStudentAddress, setUseStudentAddress] = useState(true);
  // const [phoneError, setPhoneError] = useState("");

  useEffect(() => {
    // When the useStudentAddress is checked, copy the student's address to the contact person's address
    if (useStudentAddress) {
      setFormData((prevFormData: any) => ({
        ...prevFormData,
        contactPerson: {
          ...prevFormData.contactPerson,
          street: student.street,
          houseNumber: student.houseNumber,
          bus: student.bus,
          postalCode: student.postalCode,
          city: student.city,
        },
      }));
    } else {
      // If the checkbox is unchecked, clear the address fields
      setFormData((prevFormData: any) => ({
        ...prevFormData,
        contactPerson: {
          ...prevFormData.contactPerson,
          street: "",
          houseNumber: "",
          bus: "",
          postalCode: "",
          city: "",
        },
      }));
    }
  }, [useStudentAddress, student, setFormData]); // Ensure it reacts to changes in the checkbox and student data

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prevFormData: any) => ({
      ...prevFormData,
      contactPerson: {
        ...prevFormData.contactPerson,
        [name]: value,
      },
    }));
  };

  return (
    <div className="page">
      <div className="registration-form">
        <div className="registration-form__right-content">
          <h2 className="registration-form__heading-contact">
            Contactpersoongegevens
          </h2>
          <div className="registration-form__contacts">
            <div className="registration-form__field">
              <label className="registration-form__label" htmlFor="voornaam">
                Voornaam
              </label>
              <input
                className="registration-form__input"
                id="voornaam"
                type="text"
                placeholder="Voornaam van de contactpersoon"
                name="firstName"
                value={contactPerson.firstName}
                onChange={handleInputChange}
              />
              {errors.contactPersonFirstName && (
                <p style={{ color: "red" }}>{errors.contactPersonFirstName}</p>
              )}
            </div>
            <div className="registration-form__field">
              <label className="registration-form__label" htmlFor="naam">
                Naam
              </label>
              <input
                className="registration-form__input"
                id="naam"
                type="text"
                placeholder="Naam van de contactpersoon"
                name="lastName"
                value={contactPerson.lastName}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="registration-form__field">
              <label
                className="registration-form__label"
                htmlFor="email-contactpersoon"
              >
                E-mail
              </label>
              <input
                className="registration-form__input"
                id="email-contactpersoon"
                type="email"
                name="email"
                value={contactPerson.email}
                onChange={handleInputChange}
                placeholder="Vul het e-mailadres van de contactpersoon in"
              />
              {errors.contactPersonEmail && (
                <p style={{ color: "red" }}>{errors.contactPersonEmail}</p>
              )}
            </div>
            <div className="registration-form__field">
              <label className="registration-form__label" htmlFor="phone">
                Telefoonnummer:
              </label>
              <input
                className="registration-form__input"
                type="tel"
                id="phone"
                name="phoneNumber"
                value={contactPerson.phoneNumber}
                onChange={handleInputChange}
                placeholder="+(landcode) XXX XXX XXX"
                pattern="[0-9+]*"
                maxLength={15}
                required
              />
              {/* {phoneError && <div className="error-message">{phoneError}</div>} */}
            </div>
          </div>
          <h3 className="registration-form__subheading">Adres</h3>
          <div className="registration-form__field">
            <input
              className="registration-form__input"
              id="student-address-checkbox"
              type="checkbox"
              checked={useStudentAddress}
              onChange={(e) => setUseStudentAddress(e.target.checked)}
            />
            <label
              className="registration-form__label"
              htmlFor="student-address-checkbox"
            >
              Studentenadres gebruiken
            </label>
          </div>
          {!useStudentAddress && (
            <div className="registration-form__address">
              <div className="registration-form__field">
                <label className="registration-form__label" htmlFor="postcode">
                  Postcode
                </label>
                <input
                  className="registration-form__input"
                  id="postal-code"
                  type="text"
                  name="postalCode"
                  value={contactPerson.postalCode}
                  onChange={handleInputChange}
                  placeholder="Postcode"
                  required
                />
              </div>
              <div className="registration-form__field">
                <label className="registration-form__label" htmlFor="gemeente">
                  Gemeente
                </label>
                <input
                  className="registration-form__input"
                  id="gemeente"
                  type="text"
                  name="city"
                  value={contactPerson.city}
                  onChange={handleInputChange}
                  placeholder="bijv. Brussel"
                  required
                />
              </div>
              <div className="registration-form__field">
                <label className="registration-form__label" htmlFor="straat">
                  Straat
                </label>
                <input
                  className="registration-form__input"
                  id="straat"
                  type="text"
                  name="street"
                  value={contactPerson.street}
                  onChange={handleInputChange}
                  placeholder="bijv. Grotestraat"
                  required
                />
              </div>
              <div className="registration-form__house-flat">
                <div className="registration-form__field">
                  <label
                    className="registration-form__label"
                    htmlFor="huisnummer"
                  >
                    Huisnummer
                  </label>
                  <input
                    className="registration-form__input"
                    id="huisnummer"
                    type="text"
                    name="houseNumber"
                    value={contactPerson.houseNumber}
                    onChange={handleInputChange}
                    placeholder="bijv. 31"
                    required
                  />
                </div>
                <div className="registration-form__field">
                  <label className="registration-form__label" htmlFor="bus">
                    Bus
                  </label>
                  <input
                    className="registration-form__input"
                    id="bus"
                    type="text"
                    name="bus"
                    value={contactPerson.bus}
                    onChange={handleInputChange}
                    placeholder="bijv. C24"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
