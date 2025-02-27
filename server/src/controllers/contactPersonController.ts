import prisma from "../config/prisma";
import { Request, Response } from "express";
import { encryptData, hashData, decryptData } from "../config/encrypt";
const { validationResult } = require("express-validator");

// Helper function to handle encryption and hashing for each field
const encryptAndHash = (field: string) => {
  const encrypted = encryptData(field);
  const hashed = hashData(field);
  return { encrypted, hashed };
};

export const getContactPerson = async (req: Request, res: Response) => {
  try {
    const contactPersons = await prisma.contactPerson.findMany();

    const processedContactPersons = contactPersons.map((contactPerson) => {
      return {
        ...contactPerson,
        firstName: decryptData(contactPerson.firstNameEncrypted),
        lastName: decryptData(contactPerson.lastNameEncrypted),
        email: decryptData(contactPerson.emailEncrypted),
        phoneNumber: decryptData(contactPerson.phoneNumberEncrypted),
        street: contactPerson.streetEncrypted
          ? decryptData(contactPerson.streetEncrypted)
          : "",
        houseNumber: contactPerson.houseNumberEncrypted
          ? decryptData(contactPerson.houseNumberEncrypted)
          : "",
      };
    });
    res.json(processedContactPersons);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Error getting contact persons." });
  }
};

export const createContactPerson = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }
    const {
      firstName,
      lastName,
      email,
      phoneNumber,
      street,
      houseNumber,
      bus,
      postalCode,
      city,
    } = req.body;

    // Encrypt and hash sensitive fields
    const { encrypted: encryptedFirstName, hashed: firstNameHash } =
      encryptAndHash(firstName);
    const { encrypted: encryptedLastName, hashed: lastNameHash } =
      encryptAndHash(lastName);
    const { encrypted: encryptedEmail, hashed: emailHash } =
      encryptAndHash(email);
    const { encrypted: encryptedPhoneNumber, hashed: phoneNumberHash } =
      encryptAndHash(phoneNumber);
    const { encrypted: encryptedStreet, hashed: streetHash } =
      encryptAndHash(street);
    const { encrypted: encryptedHouseNumber, hashed: houseNumberHash } =
      encryptAndHash(houseNumber);

    const contactPerson = await prisma.contactPerson.create({
      data: {
        firstNameEncrypted: encryptedFirstName,
        firstNameHash,
        lastNameEncrypted: encryptedLastName,
        lastNameHash,
        emailEncrypted: encryptedEmail,
        emailHash,
        phoneNumberEncrypted: encryptedPhoneNumber,
        phoneNumberHash,
        streetEncrypted: encryptedStreet,
        streetHash,
        houseNumberEncrypted: encryptedHouseNumber,
        houseNumberHash,
        bus,
        postalCode,
        city,
      },
    });

    res.status(201).json({ success: true, data: contactPerson });
  } catch (error) {
    console.log("Error creating contact person:", error);
    res
      .status(500)
      .json({ success: false, error: "Error creating a contact person." });
  }
};

export const deleteContactPerson = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.contactPerson.delete({ where: { id: Number(id) } });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: "Error deleting contact person." });
  }
};

export const updateContactPerson = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const {
      firstName,
      lastName,
      email,
      phoneNumber,
      street,
      houseNumber,
      bus,
      postalCode,
      city,
    } = req.body;

    const updateData: any = {}; // Only update provided fields

    if (firstName) {
      const { encrypted, hashed } = encryptAndHash(firstName);
      updateData.firstNameEncrypted = encrypted;
      updateData.firstNameHash = hashed;
    }
    if (lastName) {
      const { encrypted, hashed } = encryptAndHash(lastName);
      updateData.lastNameEncrypted = encrypted;
      updateData.lastNameHash = hashed;
    }
    if (email) {
      const { encrypted, hashed } = encryptAndHash(email);
      updateData.emailEncrypted = encrypted;
      updateData.emailHash = hashed;
    }
    if (phoneNumber) {
      const { encrypted, hashed } = encryptAndHash(phoneNumber);
      updateData.phoneNumberEncrypted = encrypted;
      updateData.phoneNumberHash = hashed;
    }
    if (street) {
      const { encrypted, hashed } = encryptAndHash(street);
      updateData.streetEncrypted = encrypted;
      updateData.streetHash = hashed;
    }
    if (houseNumber) {
      const { encrypted, hashed } = encryptAndHash(houseNumber);
      updateData.houseNumberEncrypted = encrypted;
      updateData.houseNumberHash = hashed;
    }

    updateData.bus = bus;
    updateData.postalCode = postalCode;
    updateData.city = city;

    const updatedContactPerson = await prisma.contactPerson.update({
      where: { id: Number(id) },
      data: updateData,
    });

    res.status(200).json({
      success: true,
      data: updatedContactPerson,
    });
  } catch (error) {
    console.error("Error updating contact person:", error);
    res.status(500).json({
      success: false,
      error: "Error updating contact person.",
    });
  }
};
