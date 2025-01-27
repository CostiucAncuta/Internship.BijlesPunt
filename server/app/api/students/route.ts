import { NextResponse } from "next/server";
import { pool } from "../../../lib/db";
import { encrypt } from "../../../lib/encryption";

export async function POST(req: Request) {
  try {
    const data = await req.json();

    // Encrypt sensitive data
    const encryptedData = {
      firstName: encrypt(data.firstName),
      lastName: encrypt(data.lastName),
      dateOfBirth: encrypt(data.dateOfBirth),
      streetName: encrypt(data.streetName),
      streetNumber: encrypt(data.streetNumber),
      cityName: encrypt(data.cityName),
      postalCode: encrypt(data.postalCode),
      email: data.email ? encrypt(data.email) : null,
      phone: data.phone ? encrypt(data.phone) : null,
      school: encrypt(data.school),
      yearOfStudy: encrypt(data.yearOfStudy),
      fieldOfStudy: encrypt(data.fieldOfStudy),
      notes: data.notes ? encrypt(data.notes) : null,
    };
    const client = await pool.connect();
    try {
      await client.query("BEGIN");

      const studentQuery = `
   INSERT INTO students (
    first_name, last_name, date_of_Birth, street_name, street_number, city_name, postal_code, email, phone, school, year_of_study, field_of_study, notes, created_at, updated_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, NOW(), NOW())
    RETURNING id 
 `;

      const studentValues = [
        encryptedData.firstName,
        encryptedData.lastName,
        encryptedData.dateOfBirth,
        encryptedData.streetName,
        encryptedData.streetNumber,
        encryptedData.cityName,
        encryptedData.postalCode,
        encryptedData.email,
        encryptedData.phone,
        encryptedData.school,
        encryptedData.yearOfStudy,
        encryptedData.fieldOfStudy,
        encryptedData.notes,
      ];
      const studentResult = await client.query(studentQuery, studentValues);
      const studentId = studentResult.rows[0].id;

      if (data.hasContactPerson && data.contactPerson) {
        const encryptedContactPerson = {
          firstName: encrypt(data.contactPerson.firstName),
          lastName: encrypt(data.contactPerson.lastName),
          streetName: encrypt(data.streetName),
          streetNumber: encrypt(data.streetNumber),
          cityName: encrypt(data.cityName),
          postalCode: encrypt(data.postalCode),
          email: encrypt(data.contactPerson.email),
          phone: encrypt(data.contactPerson.phone),
        };

        const contactPersonQuery = `
  INSERT INTO contact_persons (
    student_id, first_name, last_name, street_name, street_number, city_name, postal_code, email, phone, created_at, updated_at
  ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, NOW(), NOW())
`;
        const contactPersonValues = [
          studentId,
          encryptedContactPerson.firstName,
          encryptedContactPerson.lastName,
          encryptedContactPerson.streetName,
          encryptedContactPerson.streetNumber,
          encryptedContactPerson.cityName,
          encryptedContactPerson.postalCode,
          encryptedContactPerson.email,
          encryptedContactPerson.phone,
        ];
        await client.query(contactPersonQuery, contactPersonValues);
      }
      await client.query("COMMIT");
      return NextResponse.json(
        { message: "Student registered successfully" },
        { status: 201 }
      );
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  } catch (error) {
    console.error("Error registering student:", error);
    return NextResponse.json(
      { message: "Error registering student" },
      { status: 500 }
    );
  }
}
