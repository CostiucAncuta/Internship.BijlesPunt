import { Secret, Token } from "fernet";
import crypto from "crypto";
import dotenv from "dotenv";

dotenv.config();

const secretKey = process.env.FERNET_SECRET;

if (!secretKey) {
  throw new Error("FERNET_SECRET is not defined in the environment variables.");
}

const secret = new Secret(secretKey);

// Encrypts data using Fernet
export function encryptData(data: string): string {
  const token = new Token({ secret, time: Date.now() });
  return token.encode(data);
}

// Decrypts data using Fernet
export function decryptData(encryptedData: string): string {
  try {
    if (!encryptedData) {
      throw new Error("No encrypted data provided.");
    }
    console.log("Decrypting:", encryptedData); // Debugging

    const token = new Token({
      secret,
      token: encryptedData,
      ttl: 0, // Token never expires
    });

    const decryptedValue = token.decode();
    console.log("Decrypted value:", decryptedValue); // Debugging

    return decryptedValue;
  } catch (error) {
    console.error("Decryption error:", error);
    return "Decryption Failed"; // Handle errors gracefully
  }
}

// Hashes data using SHA-256 (for searching)
export function hashData(data: string): string {
  const hashedValue = crypto.createHash("sha256").update(data).digest("hex");

  console.log(`hashData() - Input: ${data}, Hashed Output: ${hashedValue}`);

  return hashedValue;
}
