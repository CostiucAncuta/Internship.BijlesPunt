import crypto from "crypto";
import dotenv from "dotenv";

dotenv.config();

// Key should be stored securely (e.g., in .env)
const ENCRYPTION_KEY =
  process.env.ENCRYPTION_KEY || "0123456789abcdef0123456789abcdef"; // 32-byte key
const IV_LENGTH = 16; // AES requires a 16-byte IV

// AES-GCM Encryption
export function encryptData(text: string): { encrypted: string; iv: string } {
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv(
    "aes-256-gcm",
    Buffer.from(ENCRYPTION_KEY, "hex"),
    iv
  );

  let encrypted = cipher.update(text, "utf8", "hex");
  encrypted += cipher.final("hex");

  return { encrypted, iv: iv.toString("hex") };
}

// AES-GCM Decryption
export function decryptData(encrypted: string, iv: string): string {
  const decipher = crypto.createDecipheriv(
    "aes-256-gcm",
    Buffer.from(ENCRYPTION_KEY, "hex"),
    Buffer.from(iv, "hex")
  );

  let decrypted = decipher.update(encrypted, "hex", "utf8");
  decrypted += decipher.final("utf8");

  return decrypted;
}

// Hashing for lookup/indexing
export function hashForIndex(text: string): string {
  return crypto.createHash("sha256").update(text).digest("hex");
}
