"use client";

import { useState } from "react";
import PhoneInput from "../PhoneInput/page";
import "@/app/globals.scss";

export default function Student() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    birthDate: "",
    school: "",
    studyYear: "",
    studyField: "",
    notes: "",
    role: "Student",
    email: "",
    postalCode: "",
    city: "",
    street: "",
    houseNumber: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3001/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, phoneNumber }),
      });

      const data = await response.json();
      if (response.ok) {
        alert("Student registered successfully!");
        setFormData({
          firstName: "",
          lastName: "",
          birthDate: "",
          school: "",
          studyYear: "",
          studyField: "",
          notes: "",
          role: "Student",
          email: "",
          postalCode: "",
          city: "",
          street: "",
          houseNumber: "",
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
          <h2 className="registration-form__heading-contact"></h2>
          <div className="registration-form__contacts">
            <PhoneInput onChange={(value) => setPhoneNumber(value)} />
          </div>
        </div>
      </form>
    </div>
  );
}
