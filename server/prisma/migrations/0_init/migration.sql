-- CreateTable
CREATE TABLE "students" (
    "studentid" SERIAL NOT NULL,
    "firstname" VARCHAR(80),
    "lastname" VARCHAR(80),
    "dateofbirth" DATE,
    "email" VARCHAR(100),
    "phone" VARCHAR(20),
    "school" VARCHAR(80),
    "yearofstudy" INTEGER,
    "fieldofstudy" VARCHAR(100),
    "notes" VARCHAR(500),
    "postcode" VARCHAR(4),
    "city" VARCHAR(40),
    "street" VARCHAR(150),

    CONSTRAINT "students_pkey" PRIMARY KEY ("studentid")
);

