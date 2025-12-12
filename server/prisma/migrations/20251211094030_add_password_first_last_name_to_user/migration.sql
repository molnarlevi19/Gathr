/*
  Warnings:

  - Added the required column `password` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `User` ADD COLUMN `password` VARCHAR(191) NOT NULL AFTER `email`,
DROP COLUMN `full_name`,
    ADD COLUMN `first_name` VARCHAR(20) NULL AFTER `password`,
    ADD COLUMN `last_name` VARCHAR(20) NULL AFTER `first_name`;
