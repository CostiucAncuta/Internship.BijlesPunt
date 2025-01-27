"use client";

import { useState } from "react";
import styles from "./page.module.scss";
import PhoneNumberInput from "../PhoneNumberInput/page";

export default function Student() {
    const [phoneNumber, setPhoneNumber] = useState("");
  
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Phone Number:", phoneNumber);
        alert(`Submitted phone number: ${phoneNumber}`);
    };

    return (
        <div className={styles.page}>
            <form className={styles["contact-person-form"]} onSubmit={handleSubmit}>
                <PhoneNumberInput phoneNumber={phoneNumber} setPhoneNumber={setPhoneNumber} />
            </form>
        </div>
    );
}