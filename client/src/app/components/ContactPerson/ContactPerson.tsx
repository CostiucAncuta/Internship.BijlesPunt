"use client";

import { useState, useEffect } from "react";
import "@/app/globals.scss";

export default function ContactPerson({
  contactPerson,
  setFormData,
  student,
  errors,
  setErrors,
}: {
  contactPerson: any;
  setFormData: any;
  student: any;
  errors: Record<string, string>;
  setErrors: (
    errors:
      | Record<string, string>
      | ((prev: Record<string, string>) => Record<string, string>)
  ) => void;
}) {
  const [useStudentAddress, setUseStudentAddress] = useState(true);
  const [backendValidationFailed, setBackendValidationFailed] = useState(false);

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
  }, [useStudentAddress, student, setFormData]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let updatedValue = value;

    if (name === "phoneNumber") {
      // Allow only digits and "+"
      updatedValue = value.replace(/[^0-9+]/g, "");

      if (updatedValue.length > 15) return;
    }

    setFormData((prevFormData: any) => {
      const updatedFormData = {
        ...prevFormData,
        contactPerson: {
          ...prevFormData.contactPerson,
          [name]: updatedValue,
        },
      };
      return updatedFormData;
    });

    setErrors((prevErrors) => {
      const updatedErrors = { ...prevErrors };

      if (name === "firstName" && updatedValue) {
        delete updatedErrors["contactPerson.firstName"];
      }

      if (name === "lastName" && updatedValue) {
        delete updatedErrors["contactPerson.lastName"];
      }

      if (name === "email" && updatedValue) {
        delete updatedErrors["contactPerson.email"];
      }

      if (name === "phoneNumber" && updatedValue) {
        delete updatedErrors["contactPerson.phoneNumber"];
      }

      if (name === "postalCode" && updatedValue) {
        delete updatedErrors["contactPerson.postalCode"];
      }

      if (name === "city" && updatedValue) {
        delete updatedErrors["contactPerson.city"];
      }

      if (name === "street" && updatedValue) {
        delete updatedErrors["contactPerson.street"];
      }

      if (name === "houseNumber" && updatedValue) {
        delete updatedErrors["contactPerson.houseNumber"];
      }

      return updatedErrors;
    });

    // Clear error when corrected
    if (name === "email") {
      const emailRegex = /^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z\d.-]+$/;
      if (emailRegex.test(updatedValue)) {
        setErrors((prevErrors: Record<string, string>) => {
          const updatedErrors: Record<string, string> = { ...prevErrors };
          delete updatedErrors["contactPerson.email"];
          return updatedErrors;
        });
      }
    }

    // Clear postal code error when corrected
    if (name === "postalCode") {
      const postalCodeRegex = /^\d{4}$/;
      if (postalCodeRegex.test(updatedValue)) {
        setErrors((prevErrors: Record<string, string>) => {
          const updatedErrors: Record<string, string> = { ...prevErrors };
          delete updatedErrors["contactPerson.postalCode"];
          return updatedErrors;
        });
      }
    }

    setBackendValidationFailed(false);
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
              {errors["contactPerson.firstName"] && (
                <p style={{ color: "red" }}>
                  {errors["contactPerson.firstName"]}
                </p>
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
              />
              {errors["contactPerson.lastName"] && (
                <p style={{ color: "red" }}>
                  {errors["contactPerson.lastName"]}
                </p>
              )}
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
                name="email"
                value={contactPerson.email}
                onChange={handleInputChange}
                placeholder="Vul het e-mailadres van de contactpersoon in"
              />
              {errors["contactPerson.email"] && (
                <p style={{ color: "red" }}>{errors["contactPerson.email"]}</p>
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
              />
              {errors["contactPerson.phoneNumber"] && (
                <p style={{ color: "red" }}>
                  {errors["contactPerson.phoneNumber"]}
                </p>
              )}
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
                />
                {errors["contactPerson.postalCode"] && (
                  <p style={{ color: "red" }}>
                    {errors["contactPerson.postalCode"]}
                  </p>
                )}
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
                />
                {errors["contactPerson.city"] && (
                  <p style={{ color: "red" }}>{errors["contactPerson.city"]}</p>
                )}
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
                />
                {errors["contactPerson.street"] && (
                  <p style={{ color: "red" }}>
                    {errors["contactPerson.street"]}
                  </p>
                )}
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
                  />
                  {errors["contactPerson.houseNumber"] && (
                    <p style={{ color: "red" }}>
                      {errors["contactPerson.houseNumber"]}
                    </p>
                  )}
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
