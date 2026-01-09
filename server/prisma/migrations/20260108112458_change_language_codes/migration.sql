/*
  Warnings:

  - You are about to drop the column `username` on the `User` table. All the data in the column will be lost.
  - You are about to alter the column `app_language` on the `User` table. The data in that column could be lost. The data in that column will be cast from `Enum(EnumId(8))` to `Enum(EnumId(1))`.

*/
-- AlterTable
ALTER TABLE `User` DROP COLUMN `username`,
    MODIFY `app_language` ENUM('EN', 'DE', 'HU', 'ES', 'FR') NOT NULL DEFAULT 'EN';
