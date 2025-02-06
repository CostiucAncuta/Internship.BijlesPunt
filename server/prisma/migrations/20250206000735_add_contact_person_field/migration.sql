/*
  Warnings:

  - Added the required column `addContactPerson` to the `ContactPerson` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "ContactPerson" ADD COLUMN     "addContactPerson" BOOLEAN NOT NULL;
