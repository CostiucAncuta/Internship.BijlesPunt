/*
  Warnings:

  - A unique constraint covering the columns `[contact_person_id]` on the table `students` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "students" ALTER COLUMN "year_of_study" SET DATA TYPE TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "students_contact_person_id_key" ON "students"("contact_person_id");
