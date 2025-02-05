/*
  Warnings:

  - You are about to drop the column `bus` on the `ContactPerson` table. All the data in the column will be lost.
  - You are about to drop the column `city` on the `ContactPerson` table. All the data in the column will be lost.
  - You are about to drop the column `houseNumber` on the `ContactPerson` table. All the data in the column will be lost.
  - You are about to drop the column `postalCode` on the `ContactPerson` table. All the data in the column will be lost.
  - You are about to drop the column `street` on the `ContactPerson` table. All the data in the column will be lost.
  - You are about to drop the column `studentContactId` on the `Student` table. All the data in the column will be lost.
  - You are about to drop the `StudentContact` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `updatedAt` to the `Address` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `ContactPerson` table without a default value. This is not possible if the table is not empty.
  - Added the required column `addressId` to the `Student` table without a default value. This is not possible if the table is not empty.
  - Added the required column `email` to the `Student` table without a default value. This is not possible if the table is not empty.
  - Added the required column `phoneNumber` to the `Student` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Student" DROP CONSTRAINT "Student_studentContactId_fkey";

-- DropForeignKey
ALTER TABLE "StudentContact" DROP CONSTRAINT "StudentContact_addressId_fkey";

-- AlterTable
ALTER TABLE "Address" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "ContactPerson" DROP COLUMN "bus",
DROP COLUMN "city",
DROP COLUMN "houseNumber",
DROP COLUMN "postalCode",
DROP COLUMN "street",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "Student" DROP COLUMN "studentContactId",
ADD COLUMN     "addressId" INTEGER NOT NULL,
ADD COLUMN     "email" TEXT NOT NULL,
ADD COLUMN     "phoneNumber" TEXT NOT NULL;

-- DropTable
DROP TABLE "StudentContact";

-- AddForeignKey
ALTER TABLE "Student" ADD CONSTRAINT "Student_addressId_fkey" FOREIGN KEY ("addressId") REFERENCES "Address"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
