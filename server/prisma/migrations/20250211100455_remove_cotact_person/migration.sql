/*
  Warnings:

  - You are about to drop the column `addContactPerson` on the `ContactPerson` table. All the data in the column will be lost.
  - You are about to drop the column `useStudentAddress` on the `ContactPerson` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "ContactPerson" DROP COLUMN "addContactPerson",
DROP COLUMN "useStudentAddress";
