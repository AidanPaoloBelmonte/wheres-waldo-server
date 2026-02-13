/*
  Warnings:

  - You are about to drop the `Marks` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Marks" DROP CONSTRAINT "Marks_characterID_fkey";

-- DropForeignKey
ALTER TABLE "Marks" DROP CONSTRAINT "Marks_imageID_fkey";

-- DropTable
DROP TABLE "Marks";

-- CreateTable
CREATE TABLE "Mark" (
    "id" SERIAL NOT NULL,
    "characterID" INTEGER NOT NULL,
    "positionX" DOUBLE PRECISION NOT NULL,
    "positionY" DOUBLE PRECISION NOT NULL,
    "imageID" INTEGER NOT NULL,

    CONSTRAINT "Mark_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Mark" ADD CONSTRAINT "Mark_characterID_fkey" FOREIGN KEY ("characterID") REFERENCES "Character"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Mark" ADD CONSTRAINT "Mark_imageID_fkey" FOREIGN KEY ("imageID") REFERENCES "Image"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
