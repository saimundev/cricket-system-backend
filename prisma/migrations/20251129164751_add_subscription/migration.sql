/*
  Warnings:

  - You are about to drop the column `location` on the `Venue` table. All the data in the column will be lost.
  - Added the required column `city` to the `Venue` table without a default value. This is not possible if the table is not empty.
  - Added the required column `country` to the `Venue` table without a default value. This is not possible if the table is not empty.
  - Added the required column `establishedYear` to the `Venue` table without a default value. This is not possible if the table is not empty.
  - Added the required column `homeTeam` to the `Venue` table without a default value. This is not possible if the table is not empty.
  - Added the required column `matchHosted` to the `Venue` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pitchType` to the `Venue` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `Venue` DROP COLUMN `location`,
    ADD COLUMN `city` VARCHAR(191) NOT NULL,
    ADD COLUMN `country` VARCHAR(191) NOT NULL,
    ADD COLUMN `establishedYear` VARCHAR(191) NOT NULL,
    ADD COLUMN `homeTeam` VARCHAR(191) NOT NULL,
    ADD COLUMN `matchHosted` INTEGER NOT NULL,
    ADD COLUMN `pitchType` VARCHAR(191) NOT NULL;

-- CreateTable
CREATE TABLE `Subscription` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `userId` INTEGER NOT NULL,
    `planName` ENUM('FREE', 'BASIC', 'PRO', 'PREMIUM') NOT NULL DEFAULT 'FREE',
    `price` DOUBLE NOT NULL DEFAULT 0,
    `status` ENUM('ACTIVE', 'EXPIRED', 'CANCELLED', 'INACTIVE') NOT NULL DEFAULT 'INACTIVE',
    `startAt` DATETIME(3) NULL,
    `expireAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Subscription_userId_key`(`userId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Subscription` ADD CONSTRAINT `Subscription_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
