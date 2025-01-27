"use client";

import dynamic from "next/dynamic";
import "react-phone-input-2/lib/style.css";
import styles from "./page.module.scss";

const PhoneInput = dynamic(() => import("react-phone-input-2"), { ssr: false });

const PhoneNumberInput = ({ phoneNumber, setPhoneNumber }) => {
  return (
    <div className={styles["registration-form__field"]}>
      <label
        className={styles["registration-form__label"]}
        htmlFor="phone-number"
      >
        Phone number
      </label>
      <PhoneInput
        country={"be"} // Початковий код країни
        value={phoneNumber}
        onChange={(value) => setPhoneNumber(value)}
        inputProps={{
          name: "phone",
          required: true,
        }}
        placeholder="Enter your phone number"
      />
    </div>
  );
};

export default PhoneNumberInput;
