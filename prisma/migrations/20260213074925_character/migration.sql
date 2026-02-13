/*
  Warnings:

  - You are about to drop the column `character` on the `Marks` table. All the data in the column will be lost.
  - Added the required column `characterID` to the `Marks` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Marks" DROP COLUMN "character",
ADD COLUMN     "characterID" INTEGER NOT NULL;

-- CreateTable
CREATE TABLE "Character" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Character_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Marks" ADD CONSTRAINT "Marks_characterID_fkey" FOREIGN KEY ("characterID") REFERENCES "Character"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
