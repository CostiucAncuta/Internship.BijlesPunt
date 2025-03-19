"use client";

import { useState } from "react";

export const useValidation = () => {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (formData: any, showContactPerson: boolean) => {
    let newErrors: Record<string, string> = {};

    // Require both student email and phone number only if showContactPerson is false
    if (
      (!showContactPerson &&
        !formData.student.email &&
        !formData.student.phoneNumber) ||
      (!showContactPerson && !formData.student.email) ||
      (!showContactPerson && !formData.student.phoneNumber)
    ) {
      newErrors.student =
        "E-mailadres van de student en Telefoonnummer zijn verplicht.";
    }

    // Validate student email if it's provided
    if (
      formData.student.email &&
      !/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z\d.-]+$/.test(formData.student.email)
    ) {
      newErrors["email"] = "Ongeldig e-mailadres.";
    }

    // Validate student postal code
    if (
      !formData.student.postalCode ||
      !/^\d{4}$/.test(formData.student.postalCode)
    ) {
      newErrors["postalCode"] = "Ongeldige postcode. Gebruik 4 cijfers.";
    }

    // If a contact person is provided, validate their email
    if (showContactPerson && formData.contactPerson.email) {
      if (
        !/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z\d.-]+$/.test(
          formData.contactPerson.email
        )
      ) {
        newErrors["contactPerson.email"] = "Ongeldig e-mailadres";
      }
    }

    // Validate contact person's postal code if not using student address
    if (showContactPerson && formData.contactPerson.postalCode) {
      if (!/^\d{4}$/.test(formData.contactPerson.postalCode)) {
        newErrors["contactPerson.postalCode"] =
          "Ongeldige postcode. Gebruik 4 cijfers.";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return {
    errors,
    validateForm,
    setErrors,
  };
};
