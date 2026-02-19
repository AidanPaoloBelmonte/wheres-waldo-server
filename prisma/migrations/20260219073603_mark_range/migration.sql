/*
  Warnings:

  - Added the required column `rangeX` to the `Mark` table without a default value. This is not possible if the table is not empty.
  - Added the required column `rangeY` to the `Mark` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Mark" ADD COLUMN     "rangeX" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "rangeY" DOUBLE PRECISION NOT NULL;
