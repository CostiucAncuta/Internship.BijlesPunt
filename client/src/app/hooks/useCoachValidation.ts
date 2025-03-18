"use client";

import { useState, useEffect } from "react";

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

    // Check if there's at least one valid subject-level combination
    const hasValidSubjectLevel = inputs.some(
      (input) => input.subject && input.selectedOptions.length > 0
    );

    if (!hasValidSubjectLevel) {
      newErrors.subjects = "Ten minste één vak met niveau(s) is verplicht.";
    }

    // Check for duplicate subjects
    const subjectsWithValues = inputs
      .filter((input) => input.subject)
      .map((input) => input.subject?.value);

    if (subjectsWithValues.length > 0) {
      const uniqueSubjects = new Set(subjectsWithValues);
      if (subjectsWithValues.length !== uniqueSubjects.size) {
        newErrors.duplicateSubject =
          "Een vak kan niet meerdere keren worden toegevoegd.";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const clearError = (fieldName: string) => {
    setErrors((prevErrors) => {
      const newErrors = { ...prevErrors };
      delete newErrors[fieldName];
      return newErrors;
    });
  };

  const clearDuplicateSubjectError = (inputs: Input[]) => {
    const subjects = inputs
      .filter((input) => input.subject)
      .map((input) => input.subject?.value);

    const uniqueSubjects = new Set(subjects);
    if (subjects.length === uniqueSubjects.size) {
      setErrors((prevErrors) => {
        const newErrors = { ...prevErrors };
        delete newErrors.duplicateSubject;
        return newErrors;
      });
    }
  };

  return {
    errors,
    validateForm,
    setErrors,
    clearError,
    clearDuplicateSubjectError,
  };
};
