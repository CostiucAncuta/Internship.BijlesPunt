/*
  Warnings:

  - The primary key for the `students` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `city` on the `students` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `students` table. All the data in the column will be lost.
  - You are about to drop the column `dateofbirth` on the `students` table. All the data in the column will be lost.
  - You are about to drop the column `fieldofstudy` on the `students` table. All the data in the column will be lost.
  - You are about to drop the column `firstname` on the `students` table. All the data in the column will be lost.
  - You are about to drop the column `lastname` on the `students` table. All the data in the column will be lost.
  - You are about to drop the column `postcode` on the `students` table. All the data in the column will be lost.
  - You are about to drop the column `street` on the `students` table. All the data in the column will be lost.
  - You are about to drop the column `studentid` on the `students` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `students` table. All the data in the column will be lost.
  - You are about to drop the column `yearofstudy` on the `students` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[contact_person_id]` on the table `students` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `city_name` to the `students` table without a default value. This is not possible if the table is not empty.
  - Added the required column `date_of_birth` to the `students` table without a default value. This is not possible if the table is not empty.
  - Added the required column `field_of_study` to the `students` table without a default value. This is not possible if the table is not empty.
  - Added the required column `first_name` to the `students` table without a default value. This is not possible if the table is not empty.
  - The required column `id` was added to the `students` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.
  - Added the required column `last_name` to the `students` table without a default value. This is not possible if the table is not empty.
  - Added the required column `postal_code` to the `students` table without a default value. This is not possible if the table is not empty.
  - Added the required column `street_name` to the `students` table without a default value. This is not possible if the table is not empty.
  - Added the required column `street_number` to the `students` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updated_at` to the `students` table without a default value. This is not possible if the table is not empty.
  - Added the required column `year_of_study` to the `students` table without a default value. This is not possible if the table is not empty.
  - Made the column `school` on table `students` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "students" DROP CONSTRAINT "students_pkey",
DROP COLUMN "city",
DROP COLUMN "createdAt",
DROP COLUMN "dateofbirth",
DROP COLUMN "fieldofstudy",
DROP COLUMN "firstname",
DROP COLUMN "lastname",
DROP COLUMN "postcode",
DROP COLUMN "street",
DROP COLUMN "studentid",
DROP COLUMN "updatedAt",
DROP COLUMN "yearofstudy",
ADD COLUMN     "city_name" TEXT NOT NULL,
ADD COLUMN     "contact_person_id" TEXT,
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "date_of_birth" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "field_of_study" TEXT NOT NULL,
ADD COLUMN     "first_name" TEXT NOT NULL,
ADD COLUMN     "id" TEXT NOT NULL,
ADD COLUMN     "last_name" TEXT NOT NULL,
ADD COLUMN     "postal_code" TEXT NOT NULL,
ADD COLUMN     "street_name" TEXT NOT NULL,
ADD COLUMN     "street_number" TEXT NOT NULL,
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "year_of_study" TEXT NOT NULL,
ALTER COLUMN "email" SET DATA TYPE TEXT,
ALTER COLUMN "phone" SET DATA TYPE TEXT,
ALTER COLUMN "school" SET NOT NULL,
ALTER COLUMN "school" SET DATA TYPE TEXT,
ALTER COLUMN "notes" SET DATA TYPE TEXT,
ADD CONSTRAINT "students_pkey" PRIMARY KEY ("id");

-- CreateTable
CREATE TABLE "contact_persons" (
    "id" TEXT NOT NULL,
    "first_name" TEXT NOT NULL,
    "last_name" TEXT NOT NULL,
    "street_name" TEXT NOT NULL,
    "street_number" TEXT NOT NULL,
    "city_name" TEXT NOT NULL,
    "postal_code" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "contact_persons_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "students_contact_person_id_key" ON "students"("contact_person_id");

-- AddForeignKey
ALTER TABLE "students" ADD CONSTRAINT "students_contact_person_id_fkey" FOREIGN KEY ("contact_person_id") REFERENCES "contact_persons"("id") ON DELETE SET NULL ON UPDATE CASCADE;
