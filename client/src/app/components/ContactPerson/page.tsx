"use client";

import { useState } from "react";
import "@/app/globals.scss";

export default function ContactPerson({
  student,
  contactPerson,
  formData,
  setFormData,
  onSubmit,
}: any) {
  const [useStudentAddress, setUseStudentAddress] = useState(true);

  const handleContactPersonChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      contactPerson: {
        ...formData.contactPerson,
        [name]: value, // Se actualizan los campos de contacto según su nombre
      },
    });
  };

  return (
    <div className="page">
      <form className="registration-form" onSubmit={onSubmit}>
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
                onChange={handleContactPersonChange}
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
                onChange={handleContactPersonChange}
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
                onChange={handleContactPersonChange}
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
                onChange={handleContactPersonChange}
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
                  name="postalCode"
                  value={contactPerson.postalCode}
                  onChange={handleContactPersonChange}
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
                  onChange={handleContactPersonChange}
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
                  onChange={handleContactPersonChange}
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
                    onChange={handleContactPersonChange}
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
                    onChange={handleContactPersonChange}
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
                  name="postalCode"
                  value={student.postalCode}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      student: {
                        ...student,
                        postalCode: e.target.value,
                      },
                    })
                  }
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
                  name="city"
                  value={student.city}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      student: {
                        ...student,
                        city: e.target.value,
                      },
                    })
                  }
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
                  placeholder="bijv. Grotestraat"
                  value={student.street}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      student: {
                        ...student,
                        street: e.target.value,
                      },
                    })
                  }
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
                    placeholder="bijv. 31"
                    value={student.houseNumber}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        student: {
                          ...student,
                          houseNumber: e.target.value,
                        },
                      })
                    }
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
                    placeholder="bijv. C24"
                    value={student.bus}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        student: {
                          ...student,
                          bus: e.target.value,
                        },
                      })
                    }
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
