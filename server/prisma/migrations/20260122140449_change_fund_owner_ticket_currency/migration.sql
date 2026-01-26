/*
  Warnings:

  - You are about to drop the column `currency_id` on the `Ticket` table. All the data in the column will be lost.
  - Made the column `user_id` on table `Fundraiser` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `currency_code` to the `Ticket` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `Fundraiser` DROP FOREIGN KEY `Fundraiser_user_id_fkey`;

-- DropForeignKey
ALTER TABLE `Ticket` DROP FOREIGN KEY `Ticket_currency_id_fkey`;

-- DropIndex
DROP INDEX `Fundraiser_user_id_fkey` ON `Fundraiser`;

-- DropIndex
DROP INDEX `Ticket_currency_id_fkey` ON `Ticket`;

-- AlterTable
ALTER TABLE `Fundraiser` MODIFY `user_id` INTEGER UNSIGNED NOT NULL,
    MODIFY `organization_id` INTEGER UNSIGNED NULL;

-- AlterTable
ALTER TABLE `Ticket` DROP COLUMN `currency_id`,
    ADD COLUMN `currency_code` VARCHAR(3) NOT NULL;

-- AddForeignKey
ALTER TABLE `Ticket` ADD CONSTRAINT `Ticket_currency_code_fkey` FOREIGN KEY (`currency_code`) REFERENCES `Currency`(`code`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Fundraiser` ADD CONSTRAINT `Fundraiser_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
