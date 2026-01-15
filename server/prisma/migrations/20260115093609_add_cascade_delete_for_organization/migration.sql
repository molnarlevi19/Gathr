-- DropForeignKey
ALTER TABLE `Donation` DROP FOREIGN KEY `Donation_donor_organization_id_fkey`;

-- DropForeignKey
ALTER TABLE `Donation` DROP FOREIGN KEY `Donation_fundraiser_id_fkey`;

-- DropForeignKey
ALTER TABLE `Event` DROP FOREIGN KEY `Event_organization_id_fkey`;

-- DropForeignKey
ALTER TABLE `EventImage` DROP FOREIGN KEY `EventImage_event_id_fkey`;

-- DropForeignKey
ALTER TABLE `EventOccurrences` DROP FOREIGN KEY `EventOccurrences_event_id_fkey`;

-- DropForeignKey
ALTER TABLE `EventTag` DROP FOREIGN KEY `EventTag_event_id_fkey`;

-- DropForeignKey
ALTER TABLE `EventUserResponse` DROP FOREIGN KEY `EventUserResponse_event_occurrence_id_fkey`;

-- DropForeignKey
ALTER TABLE `Fundraiser` DROP FOREIGN KEY `Fundraiser_organization_id_fkey`;

-- DropForeignKey
ALTER TABLE `FundraiserImage` DROP FOREIGN KEY `FundraiserImage_fundraiser_id_fkey`;

-- DropForeignKey
ALTER TABLE `FundraiserSupportingEvent` DROP FOREIGN KEY `FundraiserSupportingEvent_event_id_fkey`;

-- DropForeignKey
ALTER TABLE `FundraiserSupportingEvent` DROP FOREIGN KEY `FundraiserSupportingEvent_fundraiser_id_fkey`;

-- DropForeignKey
ALTER TABLE `FundraiserTag` DROP FOREIGN KEY `FundraiserTag_fundraiser_id_fkey`;

-- DropForeignKey
ALTER TABLE `OrganizationImage` DROP FOREIGN KEY `OrganizationImage_organization_id_fkey`;

-- DropForeignKey
ALTER TABLE `OrganizationMember` DROP FOREIGN KEY `OrganizationMember_organization_id_fkey`;

-- DropForeignKey
ALTER TABLE `Ticket` DROP FOREIGN KEY `Ticket_event_occurrences_id_fkey`;

-- DropIndex
DROP INDEX `Donation_donor_organization_id_fkey` ON `Donation`;

-- DropIndex
DROP INDEX `Event_organization_id_fkey` ON `Event`;

-- DropIndex
DROP INDEX `EventOccurrences_event_id_fkey` ON `EventOccurrences`;

-- DropIndex
DROP INDEX `EventUserResponse_event_occurrence_id_fkey` ON `EventUserResponse`;

-- DropIndex
DROP INDEX `Fundraiser_organization_id_fkey` ON `Fundraiser`;

-- DropIndex
DROP INDEX `FundraiserSupportingEvent_event_id_fkey` ON `FundraiserSupportingEvent`;

-- DropIndex
DROP INDEX `FundraiserSupportingEvent_fundraiser_id_fkey` ON `FundraiserSupportingEvent`;

-- DropIndex
DROP INDEX `Ticket_event_occurrences_id_fkey` ON `Ticket`;

-- AddForeignKey
ALTER TABLE `OrganizationMember` ADD CONSTRAINT `OrganizationMember_organization_id_fkey` FOREIGN KEY (`organization_id`) REFERENCES `Organization`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Event` ADD CONSTRAINT `Event_organization_id_fkey` FOREIGN KEY (`organization_id`) REFERENCES `Organization`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `EventUserResponse` ADD CONSTRAINT `EventUserResponse_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `EventUserResponse` ADD CONSTRAINT `EventUserResponse_event_occurrence_id_fkey` FOREIGN KEY (`event_occurrence_id`) REFERENCES `EventOccurrences`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `EventOccurrences` ADD CONSTRAINT `EventOccurrences_event_id_fkey` FOREIGN KEY (`event_id`) REFERENCES `Event`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `FundraiserSupportingEvent` ADD CONSTRAINT `FundraiserSupportingEvent_event_id_fkey` FOREIGN KEY (`event_id`) REFERENCES `Event`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `FundraiserSupportingEvent` ADD CONSTRAINT `FundraiserSupportingEvent_fundraiser_id_fkey` FOREIGN KEY (`fundraiser_id`) REFERENCES `Fundraiser`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Ticket` ADD CONSTRAINT `Ticket_event_occurrences_id_fkey` FOREIGN KEY (`event_occurrences_id`) REFERENCES `EventOccurrences`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Donation` ADD CONSTRAINT `Donation_fundraiser_id_fkey` FOREIGN KEY (`fundraiser_id`) REFERENCES `Fundraiser`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Donation` ADD CONSTRAINT `Donation_donor_organization_id_fkey` FOREIGN KEY (`donor_organization_id`) REFERENCES `Organization`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Fundraiser` ADD CONSTRAINT `Fundraiser_organization_id_fkey` FOREIGN KEY (`organization_id`) REFERENCES `Organization`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `EventImage` ADD CONSTRAINT `EventImage_event_id_fkey` FOREIGN KEY (`event_id`) REFERENCES `Event`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `FundraiserImage` ADD CONSTRAINT `FundraiserImage_fundraiser_id_fkey` FOREIGN KEY (`fundraiser_id`) REFERENCES `Fundraiser`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `OrganizationImage` ADD CONSTRAINT `OrganizationImage_organization_id_fkey` FOREIGN KEY (`organization_id`) REFERENCES `Organization`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `EventTag` ADD CONSTRAINT `EventTag_event_id_fkey` FOREIGN KEY (`event_id`) REFERENCES `Event`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `FundraiserTag` ADD CONSTRAINT `FundraiserTag_fundraiser_id_fkey` FOREIGN KEY (`fundraiser_id`) REFERENCES `Fundraiser`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
