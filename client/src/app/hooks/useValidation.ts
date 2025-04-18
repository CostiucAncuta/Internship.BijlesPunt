"use client";

import { useState } from "react";

export const useValidation = () => {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (
    formData: any,
    showContactPerson: boolean,
    useStudentAddress: boolean
  ) => {
    const newErrors: Record<string, string> = {};

    if (!formData.student.firstName) {
      newErrors["firstName"] = "Voornaam is verplicht.";
    }

    if (!formData.student.lastName) {
      newErrors["lastName"] = "Naam is verplicht.";
    }

    if (!formData.student.birthDate) {
      newErrors["birthDate"] = "Geboortedatum is verplicht.";
    }

    if (!formData.student.school) {
      newErrors["school"] = "School is verplicht";
    }

    if (!formData.student.studyYear) {
      newErrors["studyYear"] = "Studiejaar is verplicht.";
    }

    if (!formData.student.studyField) {
      newErrors["studyField"] = "Studiegebied is verplicht.";
    }

    if (!formData.student.city) {
      newErrors["city"] = "Gemeente is verplicht.";
    }

    if (!formData.student.street) {
      newErrors["street"] = "Straat is verplicht.";
    }

    if (!formData.student.houseNumber) {
      newErrors["houseNumber"] = "Huisnummer is verplicht.";
    }

    // Require both student email and phone number only if showContactPerson is false
    if (
      (!showContactPerson &&
        !formData.student.email &&
        !formData.student.phoneNumber) ||
      (!showContactPerson && !formData.student.email) ||
      (!showContactPerson && !formData.student.phoneNumber)
    ) {
      newErrors.student =
        "E-mailadres van de student en telefoonnummer zijn verplicht.";
    }

    // Validate student email if it's provided
    if (
      formData.student.email &&
      !/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z\d.-]+$/.test(formData.student.email)
    ) {
      newErrors["email"] = "Ongeldig e-mailadres.";
    }

    // Validate student postal code

    if (!formData.student.postalCode) {
      newErrors["postalCode"] = "Postcode is verplicht.";
    }
    if (
      formData.student.postalCode &&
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

    //CONTACT PERSON VALIDATION
    if (showContactPerson && !formData.contactPerson.firstName) {
      newErrors["contactPerson.firstName"] = "Voornaam is verplicht.";
    }

    if (showContactPerson && !formData.contactPerson.lastName) {
      newErrors["contactPerson.lastName"] = "Naam is verplicht";
    }

    if (showContactPerson && !formData.contactPerson.email) {
      newErrors["contactPerson.email"] = "E-mail is verplicht.";
    }

    if (showContactPerson && !formData.contactPerson.phoneNumber) {
      newErrors["contactPerson.phoneNumber"] = "Telefoonnummer is verplicht.";
    }

    // Validate contact person's postal code if not using student address
    if (
      showContactPerson &&
      formData.contactPerson.postalCode &&
      !/^\d{4}$/.test(formData.contactPerson.postalCode)
    ) {
      newErrors["contactPerson.postalCode"] =
        "Ongeldige postcode. Gebruik 4 cijfers.";
    }

    if (
      showContactPerson &&
      !useStudentAddress &&
      !formData.contactPerson.postalCode
    ) {
      newErrors["contactPerson.postalCode"] = "Postcode is verplicht.";
    }

    if (
      showContactPerson &&
      !useStudentAddress &&
      !formData.contactPerson.city
    ) {
      newErrors["contactPerson.city"] = "Gemeente is verplicht.";
    }

    if (
      showContactPerson &&
      !useStudentAddress &&
      !formData.contactPerson.street
    ) {
      newErrors["contactPerson.street"] = "Straat is verplicht.";
    }

    if (
      showContactPerson &&
      !useStudentAddress &&
      !formData.contactPerson.houseNumber
    ) {
      newErrors["contactPerson.houseNumber"] = "Huisnummer is verplicht.";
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
