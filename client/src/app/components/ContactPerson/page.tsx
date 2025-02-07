"use client";

import { useState } from "react";
import "@/app/globals.scss";

export default function ContactPerson() {
  const [useStudentAddress, setUseStudentAddress] = useState(true);

  return (
    <div className="page">
      <form className="registration-form">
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
            <div className="registration-form__field">
              <label htmlFor="phone" className="registration-form__label">
                Telefoonnummer:
              </label>
              <input
                className="registration-form__input"
                type="tel"
                id="phone"
                name="phone"
                placeholder="+(landcode) XXX XXX XXX"
                pattern="^\+[0-9]{1,3} [0-9]{3} [0-9]{3} [0-9]{3}$"
                title="Voer het nummer in het formaat + (landcode) XXX XXX XXX in"
                required
              />
            </div>
          </div>
          <h3 className="registration-form__subheading">Address</h3>
          <div className="registration-form__field">
            <input
              className="registration-form__input"
              id="checkbox"
              type="checkbox"
              checked={useStudentAddress}
              onChange={(e) => setUseStudentAddress(e.target.checked)}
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
                  placeholder="Postcode"
                  required
                />
              </div>
              <div className="registration-form__field">
                <label className="registration-form__label" htmlFor="stad">
                  Stad
                </label>
                <input
                  className="registration-form__input"
                  id="stad"
                  type="text"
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
                    placeholder="bijv. C24"
                    required
                  />
                </div>
              </div>
            </div>
          )}
          {useStudentAddress && (
            <div className="registration-form__address">
              <div className="registration-form__field">
                <label className="registration-form__label" htmlFor="postcode">
                  Postcode
                </label>
                <input
                  className="registration-form__input"
                  id="postal-code"
                  type="text"
                  placeholder="Postcode"
                  required
                />
              </div>
              <div className="registration-form__field">
                <label className="registration-form__label" htmlFor="stad">
                  Stad
                </label>
                <input
                  className="registration-form__input"
                  id="stad"
                  type="text"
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
                    placeholder="bijv. C24"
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
