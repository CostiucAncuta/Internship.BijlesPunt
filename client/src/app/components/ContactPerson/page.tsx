"use client";

import { useState } from "react";
import PhoneInput from "../PhoneInput/page";
import "@/app/globals.scss"; // імпорт глобальних стилів

export default function ContactPerson() {
  const [phoneNumber, setPhoneNumber] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Phone Number:", phoneNumber);
    alert(`Submitted phone number: ${phoneNumber}`);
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
                placeholder="Vul het e-mailadres van de contactpersoon in"
                required
              />
            </div>
            <PhoneInput onChange={(value) => setPhoneNumber(value)} />
          </div>
        </div>
      </form>
    </div>
  );
}
