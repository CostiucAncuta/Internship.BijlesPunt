import { Secret, Token } from "fernet";
import crypto from "crypto";
import dotenv from "dotenv";

dotenv.config();

const secret = new Secret(process.env.FERNET_SECRET!);

// Encrypts data using Fernet
export function encryptData(data: string): string {
  const token = new Token({ secret, time: Date.now(), iv: undefined });
  return token.encode(data);
}

// Decryption data using Fernet
export function decryptData(encryptedData: string): string {
  const token = new Token({ secret, token: encryptedData, ttl: 0 });

  return token.decode();
}

// Hashes data using SHA-256 (for searching)
export function hashData(data: string): string {
  return crypto.createHash("sha256").update(data).digest("hex");
}
