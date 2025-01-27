"use client";

import { useState } from "react";
import styles from "./page.module.scss";
import PhoneNumberInput from "../PhoneNumberInput/page";

export default function ContactPerson() {
    const [phoneNumber, setPhoneNumber] = useState("");
  
    const handleSubmit = (e) => {
      e.preventDefault();
      console.log("Phone Number:", phoneNumber);
      alert(`Submitted phone number: ${phoneNumber}`);
    };

    return (
        <div className={styles.page}>
            <form className={styles["contact-person-form"]} onSubmit={handleSubmit}>
                <div>
                    <h2>Contactpersoongegevens</h2>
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
                            placeholder="Voornaam van de contactpersoon"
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
                            placeholder="Naam van de contactpersoon"
                            required
                        />
                    </div>
                    <div className={styles["registration-form__field"]}>
                        <label
                            className={styles["registration-form__label"]}
                            htmlFor="email-contactpersoon"
                        >
                            E-mailadres contactpersoon
                        </label>
                        <input
                            className={styles["registration-form__input"]}
                            id="email-contactpersoon"
                            type="email"
                            placeholder="Vul het e-mailadres van de contactpersoon in"
                            required
                        />
                    </div>
                    <PhoneNumberInput phoneNumber={phoneNumber} setPhoneNumber={setPhoneNumber} />
                </div>
            </form>
        </div>
    );
}