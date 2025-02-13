"use client";

import { useState, useEffect } from "react";
import "@/app/globals.scss";

export default function ContactPerson({
  contactPerson,
  setFormData,
  onSubmit,
  student,
}: any) {
  const [useStudentAddress, setUseStudentAddress] = useState(true);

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

  // Use useEffect to set the initial student address
  useEffect(() => {
    if (useStudentAddress) {
      setFormData((prevFormData: any) => ({
        ...prevFormData,
        contactPerson: {
          ...prevFormData.contactPerson,
          street: prevFormData.student.street,
          houseNumber: prevFormData.student.houseNumber,
          bus: prevFormData.student.bus,
          postalCode: prevFormData.student.postalCode,
          city: prevFormData.student.city,
        },
      }));
    }
  }, []); // Runs only once on mount

  const handleCheckboxChange = (checked: boolean) => {
    setUseStudentAddress(checked);

    setFormData((prevFormData: any) => ({
      ...prevFormData,
      contactPerson: checked
        ? {
            ...prevFormData.contactPerson,
            street: prevFormData.student.street,
            houseNumber: prevFormData.student.houseNumber,
            bus: prevFormData.student.bus,
            postalCode: prevFormData.student.postalCode,
            city: prevFormData.student.city,
          }
        : {
            ...prevFormData.contactPerson,
            street: "",
            houseNumber: "",
            bus: "",
            postalCode: "",
            city: "",
          },
    }));
  };

  return (
    <div className="page">
      <div className="registration-form" onSubmit={onSubmit}>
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
                required
              />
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
                required
              />
            </div>
            <div className="registration-form__field">
              <label htmlFor="phone" className="registration-form__label">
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
                pattern="^\+[0-9]{1,3} [0-9]{3} [0-9]{3} [0-9]{3}$"
                title="Voer het nummer in het formaat + (landcode) XXX XXX XXX in"
                required
              />
            </div>
          </div>
          <h3 className="registration-form__subheading">Adres</h3>
          <div className="registration-form__field">
            <input
              className="registration-form__input"
              id="checkbox"
              type="checkbox"
              checked={useStudentAddress}
              onChange={(e) => handleCheckboxChange(e.target.checked)}
            />
            <label className="registration-form__label" htmlFor="checkbox">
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
                    required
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
