"use client";

import { useState } from "react";
import PhoneInput from "../PhoneInput/page";
import "@/app/globals.scss";

export default function ContactPerson() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    street: "",
    houseNumber: "",
    city: "",
    postalCode: "",
    email: "",
  });
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3001/contact_persons", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, phoneNumber }),
      });

      const data = await response.json();
      if (response.ok) {
        alert("Contact Person registered successfully!");
        setFormData({
          firstName: "",
          lastName: "",
          street: "",
          houseNumber: "",
          city: "",
          postalCode: "",
          email: "",
        });
        setPhoneNumber(""); // Reset phone number field
      } else {
        alert("Error: " + data.error);
      }
    } catch (error) {
      console.error("Registration error:", error);
      alert("Something went wrong.");
    }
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
                name="firstName"
                placeholder="Voornaam van de contactpersoon"
                required
                value={formData.firstName}
                onChange={handleChange}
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
                name="latstName"
                placeholder="Naam van de contactpersoon"
                required
                value={formData.lastName}
                onChange={handleChange}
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
                placeholder="Vul het e-mailadres van de contactpersoon in"
                required
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            <PhoneInput onChange={(value) => setPhoneNumber(value)} />
          </div>
        </div>
      </form>
    </div>
  );
}
