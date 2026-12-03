/*
  Warnings:

  - You are about to drop the column `email` on the `AuthToken` table. All the data in the column will be lost.
  - Made the column `userId` on table `AuthToken` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "AuthToken" DROP COLUMN "email",
ALTER COLUMN "userId" SET NOT NULL;
