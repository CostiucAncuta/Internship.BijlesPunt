/*
  Warnings:

  - You are about to drop the column `addContactPerson` on the `ContactPerson` table. All the data in the column will be lost.
  - You are about to drop the column `useStudentAddress` on the `ContactPerson` table. All the data in the column will be lost.
  - Changed the type of `birthDate` on the `Student` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- DropIndex
DROP INDEX "Student_contactPersonId_key";

-- AlterTable
ALTER TABLE "ContactPerson" DROP COLUMN "addContactPerson",
DROP COLUMN "useStudentAddress";

-- AlterTable
ALTER TABLE "Student" DROP COLUMN "birthDate",
ADD COLUMN     "birthDate" DATE NOT NULL;
