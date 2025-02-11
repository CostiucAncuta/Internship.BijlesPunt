"use client";

import { useState, useEffect } from "react";
import { createContactPerson } from "../../api/contactPersonApi";
import "@/app/globals.scss";

export default function ContactPerson({ contactPerson, setFormData }: any) {
  const [useStudentAddress, setUseStudentAddress] = useState(true);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    street: "",
    houseNumber: "",
    bus: "",
    postalCode: "",
    city: "",
    addContactPerson: true,
    useStudentAddress: true,
  });

  useEffect(() => {
    if (useStudentAddress) {
      setFormData((prevData) => ({
        ...prevData,
        ...studentAddress,
        useStudentAddress: true,
      }));
    }
  }, [useStudentAddress, studentAddress]);

  useEffect(() => {
    console.log(formData); // This logs the updated formData after it changes
  }, [formData]); // This ensures it runs when formData changes

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prevData) => {
      const updatedData = {
        ...prevData,
        [name]: type === "checkbox" ? checked : value,
      };
      console.log(updatedData); // Logs the updated state immediately
      return updatedData;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const contactPersonData = { ...formData };
    try {
      await createContactPerson(contactPersonData);
      alert("Contact person added!");
      // Add logic to handle successful creation (e.g., show a success message, clear form)
    } catch (error) {
      console.error("Error creating contact person:", error);
      // Add logic to handle error (e.g., show error message to user)
    }
  };

  if (!showContactPerson) {
    return null;
  }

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
      <form className="registration-form" onSubmit={handleSubmit}>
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
                value={formData.email}
                onChange={handleInputChange}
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
                value={formData.phoneNumber}
                onChange={handleInputChange}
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
              onChange={(e) => {
                const checked = e.target.checked;
                setUseStudentAddress(checked);

                setFormData((prevData) => ({
                  ...prevData,
                  useStudentAddress: checked,
                  ...(checked ? studentAddress : {}), // If checked, apply student address
                }));
              }}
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
                  value={formData.postalCode}
                  onChange={handleInputChange}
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
                  value={formData.city}
                  onChange={handleInputChange}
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
                  value={formData.street}
                  onChange={handleInputChange}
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
                    value={formData.houseNumber}
                    onChange={handleInputChange}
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
                    value={formData.bus}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
