"use client";

import { useState } from "react";
import PhoneInput from "../PhoneInput/page";
import "@/app/globals.scss";

export default function Student() {
  const [phoneNumber, setPhoneNumber] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Phone Number:", phoneNumber);
    alert(`Submitted phone number: ${phoneNumber}`);
  };
  return (
    <div className="page">
      <form className="registration-form" onSubmit={handleSubmit} method="POST">
        <div className="registration-form__right-content">
          <h2 className="registration-form__heading-contact"></h2>
          <div className="registration-form__contacts">
            <PhoneInput onChange={(value) => setPhoneNumber(value)} />
          </div>
        </div>
      </form>
    </div>
  );
}
