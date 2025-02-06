/*
  Warnings:

  - You are about to drop the column `addressId` on the `ContactPerson` table. All the data in the column will be lost.
  - You are about to drop the column `addressId` on the `Student` table. All the data in the column will be lost.
  - You are about to drop the `Address` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[contactPersonId]` on the table `Student` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `city` to the `ContactPerson` table without a default value. This is not possible if the table is not empty.
  - Added the required column `houseNumber` to the `ContactPerson` table without a default value. This is not possible if the table is not empty.
  - Added the required column `postalCode` to the `ContactPerson` table without a default value. This is not possible if the table is not empty.
  - Added the required column `street` to the `ContactPerson` table without a default value. This is not possible if the table is not empty.
  - Added the required column `city` to the `Student` table without a default value. This is not possible if the table is not empty.
  - Added the required column `houseNumber` to the `Student` table without a default value. This is not possible if the table is not empty.
  - Added the required column `postalCode` to the `Student` table without a default value. This is not possible if the table is not empty.
  - Added the required column `street` to the `Student` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "ContactPerson" DROP CONSTRAINT "ContactPerson_addressId_fkey";

-- DropForeignKey
ALTER TABLE "Student" DROP CONSTRAINT "Student_addressId_fkey";

-- AlterTable
ALTER TABLE "ContactPerson" DROP COLUMN "addressId",
ADD COLUMN     "bus" TEXT,
ADD COLUMN     "city" TEXT NOT NULL,
ADD COLUMN     "houseNumber" TEXT NOT NULL,
ADD COLUMN     "postalCode" TEXT NOT NULL,
ADD COLUMN     "street" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Student" DROP COLUMN "addressId",
ADD COLUMN     "bus" TEXT,
ADD COLUMN     "city" TEXT NOT NULL,
ADD COLUMN     "houseNumber" TEXT NOT NULL,
ADD COLUMN     "postalCode" TEXT NOT NULL,
ADD COLUMN     "street" TEXT NOT NULL;

-- DropTable
DROP TABLE "Address";

-- CreateIndex
CREATE UNIQUE INDEX "Student_contactPersonId_key" ON "Student"("contactPersonId");
