import { useState } from "react";

// Define the form data interface
export interface SummerCampFormData {
  selectedPeriod: string;
  firstName: string;
  lastName: string;
  parentFirstName: string;
  parentLastName: string;
  email: string;
  phoneNumber: string;
  street: string;
  houseNumber: string;
  bus: string;
  postalCode: string;
  city: string;
  dropOffBefore9: boolean;
  pickUpAfter16: boolean;
  notes: string;
}

// Define the initial form data state
export const initialFormData: SummerCampFormData = {
  selectedPeriod: "",
  firstName: "",
  lastName: "",
  parentFirstName: "",
  parentLastName: "",
  email: "",
  phoneNumber: "",
  street: "",
  houseNumber: "",
  bus: "",
  postalCode: "",
  city: "",
  dropOffBefore9: false,
  pickUpAfter16: false,
  notes: "",
};

export const useSummerCampValidation = () => {
  const [formData, setFormData] = useState<SummerCampFormData>(initialFormData);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const isValidEmail = (email: string): boolean => {
    return /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email);
  };

  // Validation function
  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.selectedPeriod) {
      newErrors.selectedPeriod = "Selecteer een kamp periode.";
    }

    if (!formData.firstName) {
      newErrors.firstName = "Dit veld is vereist.";
    }

    if (!formData.lastName) {
      newErrors.lastName = "Dit veld is vereist.";
    }

    if (!formData.parentFirstName) {
      newErrors.parentFirstName = "Dit veld is vereist.";
    }

    if (!formData.parentLastName) {
      newErrors.parentLastName = "Dit veld is vereist.";
    }

    if (!formData.email) {
      newErrors.email = "Dit veld is vereist.";
    } else if (
      !/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/.test(formData.email)
    ) {
      newErrors.email = "Voer een geldig e-mailadres in.";
    }

    if (!formData.phoneNumber) {
      newErrors.phoneNumber = "Dit veld is vereist.";
    }

    if (!formData.street) {
      newErrors.street = "Dit veld is vereist.";
    }

    if (!formData.houseNumber) {
      newErrors.houseNumber = "Dit veld is vereist.";
    }

    if (!formData.postalCode) {
      newErrors.postalCode = "Dit veld is vereist.";
    } else if (!/^\d{4}$/.test(formData.postalCode)) {
      newErrors.postalCode = "Ongeldige postcode. Gebruik 4 cijfers.";
    }

    if (!formData.city) {
      newErrors.city = "Dit veld is vereist.";
    }

    return newErrors;
  };

  // Handle input changes
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const newValue =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : value;

    // Special handling for phone number
    if (name === "phoneNumber") {
      // Only allow digits and plus symbol
      const sanitizedValue = value.replace(/[^\d+]/g, "");
      // Ensure only one plus symbol at the start
      const formattedValue = sanitizedValue.replace(/\+/g, (match) =>
        sanitizedValue.indexOf(match) === 0 ? match : ""
      );
      // Check if length is within limit (15 chars including +)
      if (formattedValue.length <= 15) {
        setFormData((prev) => ({
          ...prev,
          [name]: formattedValue,
        }));
      }
    }

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));

    setErrors((prevErrors) => {
      const newErrors = { ...prevErrors };

      // If it's the email field
      if (name === "email") {
        if (value.trim() === "") {
          newErrors[name] = "Dit veld is vereist.";
        } else if (!isValidEmail(value)) {
          newErrors[name] = "Voer een geldig e-mailadres in.";
        } else {
          delete newErrors[name];
        }
      }
      // For all other fields
      else {
        if (value.trim() !== "") {
          delete newErrors[name];
        }
      }

      return newErrors;
    });
  };

  // Handle period selection
  const handlePeriodChange = (period: string) => {
    setFormData((prev) => ({
      ...prev,
      selectedPeriod: period,
    }));

    // Clear the error
    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors.selectedPeriod;
      return newErrors;
    });
  };

  // Reset form data
  const resetForm = () => {
    setFormData(initialFormData);
    setErrors({});
  };

  // Validate on submit
  const validateOnSubmit = () => {
    const newErrors = validate();
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return {
    formData,
    errors,
    setFormData,
    handleInputChange,
    handlePeriodChange,
    validateOnSubmit,
    resetForm,
  };
};
