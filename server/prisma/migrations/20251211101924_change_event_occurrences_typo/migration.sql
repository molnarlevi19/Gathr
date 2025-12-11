/*
  Warnings:

  - You are about to drop the column `event_occurence_id` on the `EventUserResponse` table. All the data in the column will be lost.
  - You are about to drop the column `event_occurences_id` on the `Ticket` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[user_id,event_occurrence_id]` on the table `EventUserResponse` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `event_occurrence_id` to the `EventUserResponse` table without a default value. This is not possible if the table is not empty.
  - Added the required column `event_occurrences_id` to the `Ticket` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `EventUserResponse` DROP FOREIGN KEY `EventUserResponse_event_occurence_id_fkey`;

-- DropForeignKey
ALTER TABLE `EventUserResponse` DROP FOREIGN KEY `EventUserResponse_user_id_fkey`;

-- DropForeignKey
ALTER TABLE `Ticket` DROP FOREIGN KEY `Ticket_event_occurences_id_fkey`;

-- DropIndex
DROP INDEX `EventUserResponse_event_occurence_id_fkey` ON `EventUserResponse`;

-- DropIndex
DROP INDEX `EventUserResponse_user_id_event_occurence_id_key` ON `EventUserResponse`;

-- DropIndex
DROP INDEX `Ticket_event_occurences_id_fkey` ON `Ticket`;

-- AlterTable
ALTER TABLE `EventUserResponse` DROP COLUMN `event_occurence_id`,
    ADD COLUMN `event_occurrence_id` INTEGER UNSIGNED NOT NULL;

-- AlterTable
ALTER TABLE `Ticket` DROP COLUMN `event_occurences_id`,
    ADD COLUMN `event_occurrences_id` INTEGER UNSIGNED NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX `EventUserResponse_user_id_event_occurrence_id_key` ON `EventUserResponse`(`user_id`, `event_occurrence_id`);

-- AddForeignKey
ALTER TABLE `EventUserResponse` ADD CONSTRAINT `EventUserResponse_event_occurrence_id_fkey` FOREIGN KEY (`event_occurrence_id`) REFERENCES `EventOccurrences`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Ticket` ADD CONSTRAINT `Ticket_event_occurrences_id_fkey` FOREIGN KEY (`event_occurrences_id`) REFERENCES `EventOccurrences`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
