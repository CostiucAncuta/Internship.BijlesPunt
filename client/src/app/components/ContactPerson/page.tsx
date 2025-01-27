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
                    <h2>General Information</h2>
                    <div className={styles["registration-form__field"]}>
                        <label
                            className={styles["registration-form__label"]}
                            htmlFor="first-name"
                        >
                            First Name
                        </label>
                        <input
                            className={styles["registration-form__input"]}
                            id="first-name"
                            type="text"
                            placeholder="First Name"
                            required
                        />
                    </div>
                    <div className={styles["registration-form__field"]}>
                        <label
                            className={styles["registration-form__label"]}
                            htmlFor="last-name"
                        >
                            Last Name
                        </label>
                        <input
                            className={styles["registration-form__input"]}
                            id="last-name"
                            type="text"
                            placeholder="Last Name"
                            required
                        />
                    </div>
                    <div className={styles["registration-form__field"]}>
                        <label
                            className={styles["registration-form__label"]}
                            htmlFor="email"
                        >
                            Email
                        </label>
                        <input
                            className={styles["registration-form__input"]}
                            id="email"
                            type="email"
                            placeholder="Your email"
                            required
                        />
                    </div>
                    <PhoneNumberInput phoneNumber={phoneNumber} setPhoneNumber={setPhoneNumber} />
                </div>
            </form>
        </div>
    );
}