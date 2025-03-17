"use client";

import { useState } from "react";

interface SubjectLevel {
  subject: string;
  educationalLevel: string;
}

interface Input {
  id: string;
  subject: { value: string; label: string } | null;
  selectedOptions: Array<{ value: string; label: string }>;
}

// Define the error structure
interface ValidationErrors {
  email?: string;
  phoneNumber?: string;
  postalCode?: string;
  contact?: string;
  subjects?: string;
  duplicateSubject?: string;
  [key: string]: string | undefined;
}

export const useCoachValidation = () => {
  const [errors, setErrors] = useState<ValidationErrors>({});

  const validateForm = (formData: any, inputs: Input[]) => {
    let newErrors: ValidationErrors = {};

    // Validate email and phone number
    if (!formData.email && !formData.phoneNumber) {
      newErrors.contact = "E-mailadres en Telefoonnummer zijn verplicht.";
    }

    // Validate email format
    if (
      formData.email &&
      !/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z\d.-]+$/.test(formData.email)
    ) {
      newErrors.email = "Ongeldig e-mailadres.";
    }

    // Validate postal code
    if (!formData.postalCode || !/^\d{4}$/.test(formData.postalCode)) {
      newErrors.postalCode = "Ongeldige postcode. Gebruik 4 cijfers.";
    }

    // Validate subjects and levels
    if (inputs.length === 0) {
      newErrors.subjects = "Ten minste één vak met niveau(s) is verplicht.";
    }

    // Check if each input has both subject and levels
    inputs.forEach((input, index) => {
      if (!input.subject || input.selectedOptions.length === 0) {
        newErrors[`input_${index}`] = "Selecteer zowel een vak als niveau(s).";
      }
    });

    // Check for duplicate subjects
    const subjects = inputs
      .map((input) => input.subject?.value)
      .filter(Boolean);
    const uniqueSubjects = new Set(subjects);
    if (subjects.length !== uniqueSubjects.size) {
      newErrors.duplicateSubject =
        "Een vak kan niet meerdere keren worden toegevoegd.";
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
