-- --------------------------------------------------------
-- Host:                         192.168.255.78
-- Server version:               10.3.36-MariaDB-0+deb10u2 - Debian 10
-- Server OS:                    debian-linux-gnu
-- HeidiSQL Version:             11.2.0.6213
-- --------------------------------------------------------

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8 */;
/*!50503 SET NAMES utf8mb4 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;


-- Dumping database structure for ta-itenas-lab-april-26
CREATE DATABASE IF NOT EXISTS `ta-itenas-lab-april-26` /*!40100 DEFAULT CHARACTER SET utf8mb4 */;
USE `ta-itenas-lab-april-26`;

-- Dumping structure for table ta-itenas-lab-april-26.admin_logs
CREATE TABLE IF NOT EXISTS `admin_logs` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint(20) unsigned NOT NULL,
  `action` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `model` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `model_id` bigint(20) unsigned DEFAULT NULL,
  `ip_address` varchar(45) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `admin_logs_user_id_foreign` (`user_id`),
  CONSTRAINT `admin_logs_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=68 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table ta-itenas-lab-april-26.admin_logs: ~67 rows (approximately)
DELETE FROM `admin_logs`;
/*!40000 ALTER TABLE `admin_logs` DISABLE KEYS */;
INSERT INTO `admin_logs` (`id`, `user_id`, `action`, `model`, `model_id`, `ip_address`, `created_at`, `updated_at`) VALUES
	(1, 1, 'create', 'User', 2, '127.0.0.1', '2025-10-15 21:41:09', '2025-10-15 21:41:09'),
	(2, 1, 'create', 'Practicum', 1, '127.0.0.1', '2025-10-16 16:06:52', '2025-10-16 16:06:52'),
	(3, 1, 'create', 'Logbook', 2, '127.0.0.1', '2025-10-16 16:07:39', '2025-10-16 16:07:39'),
	(4, 1, 'create', 'Logbook', 3, '127.0.0.1', '2025-10-16 16:08:04', '2025-10-16 16:08:04'),
	(5, 1, 'create', 'Logbook', 4, '127.0.0.1', '2025-10-16 16:08:30', '2025-10-16 16:08:30'),
	(6, 1, 'create', 'Logbook', 5, '127.0.0.1', '2025-10-16 16:08:45', '2025-10-16 16:08:45'),
	(7, 1, 'update', 'Practicum', 1, '127.0.0.1', '2025-10-16 17:04:24', '2025-10-16 17:04:24'),
	(8, 1, 'create', 'Practicum', 2, '127.0.0.1', '2025-10-17 17:36:48', '2025-10-17 17:36:48'),
	(9, 1, 'update', 'Practicum', 2, '127.0.0.1', '2025-10-17 17:37:04', '2025-10-17 17:37:04'),
	(10, 1, 'create', 'Lab', 9, '127.0.0.1', '2025-10-17 23:09:22', '2025-10-17 23:09:22'),
	(11, 1, 'create', 'Lab', 10, '127.0.0.1', '2025-10-17 23:09:22', '2025-10-17 23:09:22'),
	(12, 1, 'create', 'Course', 7, '127.0.0.1', '2025-10-17 23:10:46', '2025-10-17 23:10:46'),
	(13, 1, 'create', 'Course', 8, '127.0.0.1', '2025-10-17 23:10:46', '2025-10-17 23:10:46'),
	(14, 1, 'create', 'MasterHazard', 13, '127.0.0.1', '2025-10-17 23:10:46', '2025-10-17 23:10:46'),
	(15, 1, 'create', 'MasterHazard', 14, '127.0.0.1', '2025-10-17 23:10:46', '2025-10-17 23:10:46'),
	(16, 1, 'create', 'MasterHazard', 15, '127.0.0.1', '2025-10-17 23:10:46', '2025-10-17 23:10:46'),
	(17, 1, 'create', 'MasterItem', 21, '127.0.0.1', '2025-10-17 23:10:46', '2025-10-17 23:10:46'),
	(18, 1, 'create', 'MasterItem', 22, '127.0.0.1', '2025-10-17 23:10:46', '2025-10-17 23:10:46'),
	(19, 1, 'create', 'MasterItem', 23, '127.0.0.1', '2025-10-17 23:10:46', '2025-10-17 23:10:46'),
	(20, 1, 'create', 'MasterItem', 24, '127.0.0.1', '2025-10-17 23:10:46', '2025-10-17 23:10:46'),
	(21, 1, 'create', 'MasterItem', 25, '127.0.0.1', '2025-10-17 23:10:46', '2025-10-17 23:10:46'),
	(22, 1, 'create', 'MasterInstruction', 13, '127.0.0.1', '2025-10-17 23:10:46', '2025-10-17 23:10:46'),
	(23, 1, 'create', 'MasterInstruction', 14, '127.0.0.1', '2025-10-17 23:10:46', '2025-10-17 23:10:46'),
	(24, 1, 'create', 'MasterInstruction', 15, '127.0.0.1', '2025-10-17 23:10:46', '2025-10-17 23:10:46'),
	(25, 1, 'create', 'MasterInstruction', 16, '127.0.0.1', '2025-10-17 23:10:46', '2025-10-17 23:10:46'),
	(26, 1, 'create', 'Practicum', 3, '127.0.0.1', '2025-10-17 23:10:46', '2025-10-17 23:10:46'),
	(27, 1, 'create', 'Practicum', 4, '127.0.0.1', '2025-10-17 23:10:46', '2025-10-17 23:10:46'),
	(28, 1, 'create', 'Practicum', 5, '127.0.0.1', '2025-10-17 23:10:46', '2025-10-17 23:10:46'),
	(29, 1, 'create', 'Practicum', 6, '127.0.0.1', '2025-10-17 23:10:46', '2025-10-17 23:10:46'),
	(30, 1, 'create', 'Practicum', 7, '127.0.0.1', '2025-10-17 23:14:50', '2025-10-17 23:14:50'),
	(31, 1, 'create', 'Practicum', 8, '127.0.0.1', '2025-10-17 23:14:50', '2025-10-17 23:14:50'),
	(32, 1, 'create', 'Practicum', 9, '127.0.0.1', '2025-10-17 23:14:50', '2025-10-17 23:14:50'),
	(33, 1, 'update', 'Practicum', 3, '127.0.0.1', '2025-10-17 23:23:54', '2025-10-17 23:23:54'),
	(34, 1, 'update', 'Practicum', 4, '127.0.0.1', '2025-10-17 23:23:54', '2025-10-17 23:23:54'),
	(35, 1, 'update', 'Practicum', 5, '127.0.0.1', '2025-10-17 23:23:54', '2025-10-17 23:23:54'),
	(36, 1, 'update', 'Practicum', 6, '127.0.0.1', '2025-10-17 23:23:54', '2025-10-17 23:23:54'),
	(37, 1, 'update', 'Practicum', 7, '127.0.0.1', '2025-10-17 23:23:54', '2025-10-17 23:23:54'),
	(38, 1, 'update', 'Practicum', 8, '127.0.0.1', '2025-10-17 23:23:54', '2025-10-17 23:23:54'),
	(39, 1, 'update', 'Practicum', 9, '127.0.0.1', '2025-10-17 23:23:54', '2025-10-17 23:23:54'),
	(40, 2, 'update', 'MasterItem', 21, '127.0.0.1', '2026-04-22 16:23:46', '2026-04-22 16:23:46'),
	(41, 2, 'create', 'MasterItem', 26, '127.0.0.1', '2026-04-22 16:24:34', '2026-04-22 16:24:34'),
	(42, 2, 'update', 'MasterItem', 1, '127.0.0.1', '2026-04-22 16:26:06', '2026-04-22 16:26:06'),
	(43, 2, 'update', 'MasterItem', 2, '127.0.0.1', '2026-04-22 16:26:30', '2026-04-22 16:26:30'),
	(44, 2, 'update', 'MasterItem', 3, '127.0.0.1', '2026-04-22 16:26:55', '2026-04-22 16:26:55'),
	(45, 2, 'update', 'MasterItem', 4, '127.0.0.1', '2026-04-22 16:27:27', '2026-04-22 16:27:27'),
	(46, 2, 'update', 'MasterItem', 21, '127.0.0.1', '2026-04-22 16:27:48', '2026-04-22 16:27:48'),
	(47, 2, 'update', 'MasterItem', 5, '127.0.0.1', '2026-04-22 16:28:13', '2026-04-22 16:28:13'),
	(48, 2, 'update', 'MasterItem', 6, '127.0.0.1', '2026-04-22 16:28:54', '2026-04-22 16:28:54'),
	(49, 2, 'update', 'MasterItem', 7, '127.0.0.1', '2026-04-22 16:29:16', '2026-04-22 16:29:16'),
	(50, 2, 'update', 'MasterItem', 8, '127.0.0.1', '2026-04-22 16:29:42', '2026-04-22 16:29:42'),
	(51, 2, 'update', 'MasterItem', 9, '127.0.0.1', '2026-04-22 16:30:03', '2026-04-22 16:30:03'),
	(52, 2, 'update', 'MasterItem', 10, '127.0.0.1', '2026-04-22 16:30:21', '2026-04-22 16:30:21'),
	(53, 2, 'update', 'MasterItem', 11, '127.0.0.1', '2026-04-22 16:30:42', '2026-04-22 16:30:42'),
	(54, 2, 'update', 'MasterItem', 12, '127.0.0.1', '2026-04-22 16:31:03', '2026-04-22 16:31:03'),
	(55, 2, 'delete', 'MasterItem', 13, '127.0.0.1', '2026-04-22 16:32:39', '2026-04-22 16:32:39'),
	(56, 2, 'delete', 'MasterItem', 14, '127.0.0.1', '2026-04-22 16:32:53', '2026-04-22 16:32:53'),
	(57, 2, 'delete', 'MasterItem', 15, '127.0.0.1', '2026-04-22 16:33:01', '2026-04-22 16:33:01'),
	(58, 2, 'delete', 'MasterItem', 16, '127.0.0.1', '2026-04-22 16:33:06', '2026-04-22 16:33:06'),
	(59, 2, 'delete', 'MasterItem', 17, '127.0.0.1', '2026-04-22 16:33:11', '2026-04-22 16:33:11'),
	(60, 2, 'delete', 'MasterItem', 18, '127.0.0.1', '2026-04-22 16:33:19', '2026-04-22 16:33:19'),
	(61, 2, 'delete', 'MasterItem', 19, '127.0.0.1', '2026-04-22 16:33:25', '2026-04-22 16:33:25'),
	(62, 2, 'delete', 'MasterItem', 20, '127.0.0.1', '2026-04-22 16:33:31', '2026-04-22 16:33:31'),
	(63, 2, 'delete', 'MasterItem', 25, '127.0.0.1', '2026-04-22 16:33:38', '2026-04-22 16:33:38'),
	(64, 2, 'delete', 'MasterItem', 24, '127.0.0.1', '2026-04-22 16:33:44', '2026-04-22 16:33:44'),
	(65, 2, 'delete', 'MasterItem', 23, '127.0.0.1', '2026-04-22 16:34:02', '2026-04-22 16:34:02'),
	(66, 2, 'update', 'MasterItem', 21, '127.0.0.1', '2026-04-22 16:34:34', '2026-04-22 16:34:34'),
	(67, 2, 'delete', 'MasterItem', 22, '127.0.0.1', '2026-04-22 16:35:36', '2026-04-22 16:35:36');
/*!40000 ALTER TABLE `admin_logs` ENABLE KEYS */;

-- Dumping structure for table ta-itenas-lab-april-26.cache
CREATE TABLE IF NOT EXISTS `cache` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `value` mediumtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` int(11) NOT NULL,
  PRIMARY KEY (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table ta-itenas-lab-april-26.cache: ~2 rows (approximately)
DELETE FROM `cache`;
/*!40000 ALTER TABLE `cache` DISABLE KEYS */;
INSERT INTO `cache` (`key`, `value`, `expiration`) VALUES
	('k3-laboratorium-teknik-listrik-polban-cache-livewire-rate-limiter:16d36dff9abd246c67dfac3e63b993a169af77e6', 'i:1;', 1776874959),
	('k3-laboratorium-teknik-listrik-polban-cache-livewire-rate-limiter:16d36dff9abd246c67dfac3e63b993a169af77e6:timer', 'i:1776874959;', 1776874959);
/*!40000 ALTER TABLE `cache` ENABLE KEYS */;

-- Dumping structure for table ta-itenas-lab-april-26.cache_locks
CREATE TABLE IF NOT EXISTS `cache_locks` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `owner` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` int(11) NOT NULL,
  PRIMARY KEY (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table ta-itenas-lab-april-26.cache_locks: ~0 rows (approximately)
DELETE FROM `cache_locks`;
/*!40000 ALTER TABLE `cache_locks` DISABLE KEYS */;
/*!40000 ALTER TABLE `cache_locks` ENABLE KEYS */;

-- Dumping structure for table ta-itenas-lab-april-26.courses
CREATE TABLE IF NOT EXISTS `courses` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `lab_id` bigint(20) unsigned NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `code` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `courses_code_unique` (`code`),
  KEY `courses_lab_id_foreign` (`lab_id`),
  CONSTRAINT `courses_lab_id_foreign` FOREIGN KEY (`lab_id`) REFERENCES `labs` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table ta-itenas-lab-april-26.courses: ~8 rows (approximately)
DELETE FROM `courses`;
/*!40000 ALTER TABLE `courses` DISABLE KEYS */;
INSERT INTO `courses` (`id`, `lab_id`, `name`, `code`, `description`, `created_at`, `updated_at`) VALUES
	(1, 1, 'Praktikum Instalasi Listrik Tenaga', 'KIM301', 'Mata kuliah yang mempelajari metode analisis kualitatif dan kuantitatif dalam kimia', '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(2, 1, 'Praktikum Instalasi Listrik Penerangan', 'KIM302', 'Mata kuliah yang mempelajari senyawa organik dan reaksi-reaksinya', '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(3, 1, 'Praktikum Instalasi Listrik Industri', 'KIM303', 'Mata kuliah yang mempelajari prinsip-prinsip fisika dalam kimia', '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(4, 1, 'Praktikum Proteksi Tegangan Rendah', 'KIM304', 'Mata kuliah yang mempelajari proses kimia dalam organisme hidup', '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(5, 1, 'Praktikum Teknik Perawatan Dan Perbaikan', 'KIM305', 'Mata kuliah yang mempelajari senyawa anorganik dan sifat-sifatnya', '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(6, 2, 'Praktikum Pengukuran Sistem Tenaga', 'KIM306', 'Mata kuliah yang mempelajari penggunaan instrumen dalam analisis kimia', '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(7, 2, 'Praktikum Instalasi Tegangan Menengah', 'ELD-101', NULL, '2025-10-17 23:10:46', '2025-10-17 23:10:46'),
	(8, 2, 'Pemrograman Web', 'PWB-201', NULL, '2025-10-17 23:10:46', '2025-10-17 23:10:46');
/*!40000 ALTER TABLE `courses` ENABLE KEYS */;

-- Dumping structure for table ta-itenas-lab-april-26.failed_jobs
CREATE TABLE IF NOT EXISTS `failed_jobs` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `uuid` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `connection` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `queue` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `exception` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table ta-itenas-lab-april-26.failed_jobs: ~0 rows (approximately)
DELETE FROM `failed_jobs`;
/*!40000 ALTER TABLE `failed_jobs` DISABLE KEYS */;
/*!40000 ALTER TABLE `failed_jobs` ENABLE KEYS */;

-- Dumping structure for table ta-itenas-lab-april-26.jobs
CREATE TABLE IF NOT EXISTS `jobs` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `queue` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `attempts` tinyint(3) unsigned NOT NULL,
  `reserved_at` int(10) unsigned DEFAULT NULL,
  `available_at` int(10) unsigned NOT NULL,
  `created_at` int(10) unsigned NOT NULL,
  PRIMARY KEY (`id`),
  KEY `jobs_queue_index` (`queue`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table ta-itenas-lab-april-26.jobs: ~0 rows (approximately)
DELETE FROM `jobs`;
/*!40000 ALTER TABLE `jobs` DISABLE KEYS */;
/*!40000 ALTER TABLE `jobs` ENABLE KEYS */;

-- Dumping structure for table ta-itenas-lab-april-26.job_batches
CREATE TABLE IF NOT EXISTS `job_batches` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `total_jobs` int(11) NOT NULL,
  `pending_jobs` int(11) NOT NULL,
  `failed_jobs` int(11) NOT NULL,
  `failed_job_ids` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `options` mediumtext COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `cancelled_at` int(11) DEFAULT NULL,
  `created_at` int(11) NOT NULL,
  `finished_at` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table ta-itenas-lab-april-26.job_batches: ~0 rows (approximately)
DELETE FROM `job_batches`;
/*!40000 ALTER TABLE `job_batches` DISABLE KEYS */;
/*!40000 ALTER TABLE `job_batches` ENABLE KEYS */;

-- Dumping structure for table ta-itenas-lab-april-26.labs
CREATE TABLE IF NOT EXISTS `labs` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `code` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `capacity` int(11) NOT NULL,
  `location` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `introduction_content` text COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `qr_code` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `qr_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `labs_name_unique` (`name`),
  UNIQUE KEY `labs_code_unique` (`code`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table ta-itenas-lab-april-26.labs: ~2 rows (approximately)
DELETE FROM `labs`;
/*!40000 ALTER TABLE `labs` DISABLE KEYS */;
INSERT INTO `labs` (`id`, `name`, `code`, `description`, `capacity`, `location`, `introduction_content`, `qr_code`, `qr_url`, `created_at`, `updated_at`) VALUES
	(1, 'Laboratorium Instalasi Listrik', 'LAB-001', 'Laboratorium untuk praktikum kimia analitik dengan peralatan titrasi dan spektrofotometri', 24, 'Gedung A Lantai 2', NULL, NULL, NULL, '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(2, 'Laboratorium Sistem Distribusi Tenaga Listrik', 'LAB-002', 'Laboratorium untuk sintesis dan analisis senyawa organik dengan fume hood', 20, 'Gedung A Lantai 2', NULL, NULL, NULL, '2025-10-14 15:06:03', '2025-10-14 15:06:03');
/*!40000 ALTER TABLE `labs` ENABLE KEYS */;

-- Dumping structure for table ta-itenas-lab-april-26.logbooks
CREATE TABLE IF NOT EXISTS `logbooks` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `practicum_id` bigint(20) unsigned NOT NULL,
  `student_name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `student_nim` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_practicum_student` (`practicum_id`,`student_nim`),
  KEY `logbooks_practicum_id_foreign` (`practicum_id`),
  CONSTRAINT `logbooks_practicum_id_foreign` FOREIGN KEY (`practicum_id`) REFERENCES `practicums` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=22 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table ta-itenas-lab-april-26.logbooks: ~14 rows (approximately)
DELETE FROM `logbooks`;
/*!40000 ALTER TABLE `logbooks` DISABLE KEYS */;
INSERT INTO `logbooks` (`id`, `practicum_id`, `student_name`, `student_nim`, `created_at`, `updated_at`) VALUES
	(3, 1, 'Akbar', '6516516', '2025-10-16 16:08:04', '2025-10-16 16:08:04'),
	(4, 1, 'adit', '1651218', '2025-10-16 16:08:30', '2025-10-16 16:08:30'),
	(8, 2, 'Bhara', '2316132168', '2025-10-17 17:39:50', '2025-10-17 17:39:50'),
	(9, 1, 'Muhammad Zaidan', '231364052', '2025-10-17 22:45:17', '2025-10-17 22:45:17'),
	(10, 1, 'Umar said', '231364050', '2025-10-17 22:48:37', '2025-10-17 22:48:37'),
	(11, 1, 'Mbull Bread', '221564849', '2025-10-17 22:49:55', '2025-10-17 22:49:55'),
	(14, 1, 'Fahmi Abdul Aziz', '564168651', '2025-10-17 22:56:25', '2025-10-17 22:56:25'),
	(15, 1, 'Fahmi Abdul Aziz', '564168650', '2025-10-17 22:56:44', '2025-10-17 22:56:44'),
	(16, 1, 'Fahmi Abdul Aziz', '564168659', '2025-10-17 22:57:37', '2025-10-17 22:57:37'),
	(17, 1, 'Fahmi Abdul Aziz', '564168658', '2025-10-17 23:00:19', '2025-10-17 23:00:19'),
	(18, 1, 'Fahmi Abdul Aziz', '564168657', '2025-10-17 23:01:25', '2025-10-17 23:01:25'),
	(19, 1, 'bintang', '152016078', '2026-04-22 17:07:54', '2026-04-22 17:07:54'),
	(20, 9, 'bintang', '152016078', '2026-04-22 17:09:16', '2026-04-22 17:09:16'),
	(21, 3, 'Muhammad Zaidan', '651651681', '2026-04-22 18:06:46', '2026-04-22 18:06:46');
/*!40000 ALTER TABLE `logbooks` ENABLE KEYS */;

-- Dumping structure for table ta-itenas-lab-april-26.logbook_entries
CREATE TABLE IF NOT EXISTS `logbook_entries` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `logbook_id` bigint(20) unsigned NOT NULL,
  `tanggal` date DEFAULT NULL,
  `pertemuan` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `kegiatan` text COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `evaluasi` text COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `keterangan` text COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `validasi` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `logbook_entries_logbook_id_foreign` (`logbook_id`),
  CONSTRAINT `logbook_entries_logbook_id_foreign` FOREIGN KEY (`logbook_id`) REFERENCES `logbooks` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table ta-itenas-lab-april-26.logbook_entries: ~7 rows (approximately)
DELETE FROM `logbook_entries`;
/*!40000 ALTER TABLE `logbook_entries` DISABLE KEYS */;
INSERT INTO `logbook_entries` (`id`, `logbook_id`, `tanggal`, `pertemuan`, `kegiatan`, `evaluasi`, `keterangan`, `validasi`, `created_at`, `updated_at`) VALUES
	(1, 19, '2026-04-01', '1', '1', '1', '1', 'Valid', '2026-04-22 17:07:54', '2026-04-22 17:07:54'),
	(2, 19, '2026-04-29', '2', '2', '2', '2', 'Valid', '2026-04-22 17:08:35', '2026-04-22 17:08:35'),
	(3, 19, '2026-04-30', '3', '3', '3', '3', 'Valid', '2026-04-22 17:08:35', '2026-04-22 17:08:35'),
	(4, 20, '2026-04-07', '4', '4', '4', '4', 'Valid', '2026-04-22 17:09:16', '2026-04-22 17:09:16'),
	(5, 20, '2026-05-07', '5', '5', '5', '5', 'Valid', '2026-04-22 17:09:16', '2026-04-22 17:09:16'),
	(6, 19, '2026-04-02', '1', '1', '1', '1', 'Valid', '2026-04-22 17:13:12', '2026-04-22 17:13:12'),
	(7, 21, '2005-09-15', '1', 'asd', 'asd', 'asd', 'Valid', '2026-04-22 18:06:46', '2026-04-22 18:06:46');
/*!40000 ALTER TABLE `logbook_entries` ENABLE KEYS */;

-- Dumping structure for table ta-itenas-lab-april-26.master_hazards
CREATE TABLE IF NOT EXISTS `master_hazards` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `icon` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `master_hazards_title_unique` (`title`)
) ENGINE=InnoDB AUTO_INCREMENT=28 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table ta-itenas-lab-april-26.master_hazards: ~26 rows (approximately)
DELETE FROM `master_hazards`;
/*!40000 ALTER TABLE `master_hazards` DISABLE KEYS */;
INSERT INTO `master_hazards` (`id`, `title`, `description`, `icon`, `created_at`, `updated_at`) VALUES
	(1, 'Tracing Kabel', 'Proses identifikasi jalur kabel untuk memastikan sambungan antar komponen sudah benar dan jalur listrik terhubung sesuai diagram instalasi listrik.', 'fas fa-code-branch', '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(2, 'Pemasangan Instalasi Pada Panel', 'Proses penyusunan komponen, perakitan kabel (wiring), dan terminasi pada panel listrik untuk memastikan sistem distribusi tenaga bekerja dengan aman dan sesuai diagram.', 'fas fa-microchip', '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(3, 'Pemasangan Instalasi Pada Motor Listrik', 'Proses penyambungan kabel daya dan sistem kontrol ke terminal motor untuk memastikan putaran, arah, serta perlindungan motor berjalan dengan aman dan sesuai spesifikasi.', 'fas fa-industry', '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(4, 'Perakitan instalasi penerangan', 'Proses pemasangan titik lampu, saklar, dan komponen pendukung untuk membentuk sistem pencahayaan yang aman, fungsional, dan sesuai dengan standar instalasi kelistrikan.', 'fas fa-lightbulb', '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(5, 'Perakitan instalasi panel', 'Proses penyusunan komponen kendali dan proteksi, pengabelan (wiring), serta terminasi pada panel listrik untuk memastikan sistem distribusi tenaga bekerja dengan aman sesuai spesifikasi teknis.', 'fas fa-tachometer-alt', '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(6, 'Pengujian instalasi', 'Proses pemeriksaan dan pengetesan sistem kelistrikan untuk memastikan setiap komponen berfungsi dengan benar serta aman dioperasikan sesuai dengan diagram pengawatan.', 'fas fa-check-circle', '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(7, 'Pemasangan rangkaian kontrol/daya', 'Proses menghubungkan kabel daya (untuk tenaga) dan kabel kontrol (untuk perintah) agar sistem bisa bekerja sesuai perencanaan', 'fas fa-project-diagram', '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(8, 'Pengujian MCB 1 Fasa (Kontrol)', 'Proses mencoba menguji kinerja MCB untuk memastikan perangkat proteksi ini dapat memutus aliran listrik secara otomatis saat terjadi gangguan, demi menjaga keamanan rangkaian kontrol.', 'fas fa-shield-alt', '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(9, 'Pengamatan data dan pengujian', 'Proses mencatat hasil pengukuran dan kinerja sistem selama pengujian untuk memastikan data yang diperoleh akurat dan sesuai dengan kondisi kerja sebenarnya.', 'fas fa-chart-line', '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(10, 'Perakitan rangkaian proteksi', 'Proses merakit komponen pengaman agar sistem kelistrikan terlindungi dari kerusakan jika terjadi gangguan seperti beban lebih atau hubung singkat.', 'fas fa-shield-virus', '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(11, 'Penyambungan ke sumber', 'Proses menghubungkan rangkaian yang sudah dirakit ke sumber listrik agar sistem siap untuk diuji dan dijalankan.', 'fas fa-plug', '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(12, 'Pengujian MCB & dummy load', 'Proses menguji kinerja MCB dengan memberikan beban (dummy load) untuk memastikan sistem proteksi bekerja tepat waktu saat terjadi gangguan.', 'fas fa-tasks', '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(13, 'Pengamatan sistem proteksi', 'Proses memantau dan mencatat cara kerja sistem pengaman saat kondisi normal maupun saat terjadi gangguan untuk memastikan proteksi bekerja dengan handal.', 'fas fa-eye', '2025-10-17 23:10:46', '2025-10-17 23:10:46'),
	(14, 'Pemeriksaan kondisi fisik motor listrik', 'Proses mengecek kondisi fisik motor secara visual untuk memastikan tidak ada bagian yang rusak, berkarat, atau longgar sebelum motor dioperasikan.', 'fas fa-search', '2025-10-17 23:10:46', '2025-10-17 23:10:46'),
	(15, 'Pengukuran resistansi isolasi menggunakan insulation tester', 'Proses mengecek kualitas lapisan isolasi pada belitan motor menggunakan insulation tester untuk memastikan tidak ada kebocoran arus yang berbahaya.', 'fas fa-charging-station', '2025-10-17 23:10:46', '2025-10-17 23:10:46'),
	(17, 'Pemeriksaan kontinuitas belitan motor dengan multimeter', 'Proses mengecek kondisi belitan di dalam motor menggunakan multimeter untuk memastikan kumparan dalam keadaan baik dan tidak ada yang putus.', 'fas fa-ruler-combined', '2026-04-21 00:09:10', '2026-04-21 00:09:10'),
	(18, 'Penyambungan motor ke sumber listrik', 'Proses menghubungkan kabel daya motor ke sumber listrik dengan benar dan aman agar motor siap untuk dijalankan.', 'fas fa-power-off', '2026-04-21 00:09:10', '2026-04-21 00:09:10'),
	(19, 'Pengujian motor tanpa beban', 'Proses mencoba menjalankan motor dalam kondisi tanpa beban untuk memastikan putaran, suara, dan arus motor sudah berjalan normal sesuai spesifikasinya.', 'fas fa-cogs', '2026-04-21 00:09:10', '2026-04-21 00:09:10'),
	(20, 'Pemasangan rangkaian', 'Proses menyusun dan menghubungkan komponen-komponen listrik sesuai dengan diagram agar menjadi satu kesatuan sistem yang siap bekerja.', 'fas fa-cube', '2026-04-21 00:11:03', '2026-04-21 00:11:03'),
	(21, 'Pengujian rangkaian', 'Proses mencoba menjalankan sistem yang sudah dirakit untuk memastikan semua fungsi berjalan dengan normal dan aman.', 'fas fa-vial', '2026-04-21 00:11:03', '2026-04-21 00:11:03'),
	(22, 'Pengamatan dan pencatatan data', 'Proses memantau kinerja sistem selama pengujian serta mencatat hasil pengukuran sebagai bukti bahwa rangkaian bekerja sesuai spesifikasi.', 'fas fa-table', '2026-04-21 00:11:03', '2026-04-21 00:11:03'),
	(23, 'Persiapan dan Pengecekan Alat', 'Proses memastikan semua peralatan yang akan digunakan dalam kondisi baik, lengkap, dan aman sebelum memulai pekerjaan.', 'fas fa-tools', '2026-04-21 00:11:44', '2026-04-21 00:11:44'),
	(24, 'Operasi Kubikel (LBS/CB/DS)', 'Proses mengoperasikan komponen utama pada kubikel, seperti memutus atau menyambungkan aliran listrik menggunakan Load Break Switch (LBS), Circuit Breaker (CB), atau Disconnecting Switch (DS).', 'fas fa-bolt', '2026-04-21 00:11:44', '2026-04-21 00:11:44'),
	(25, 'Melepas/Memasang Earthing Switch (ES)', 'Proses mengamankan rangkaian dengan menghubungkan sistem ke tanah (grounding) untuk memastikan tidak ada sisa tegangan saat dilakukan pemeliharaan.', 'fas fa-ground', '2026-04-21 00:11:44', '2026-04-21 00:11:44'),
	(26, 'Pengujian Tahanan Isolasi (Megger)', 'Proses menguji kualitas isolasi kabel atau komponen listrik menggunakan Megger untuk memastikan tidak ada kebocoran arus yang bisa menyebabkan hubung singkat.', 'fas fa-waveform', '2026-04-21 00:11:44', '2026-04-21 00:11:44'),
	(27, 'Pengukuran Bushing & Lilitan Trafo', 'Proses mengecek kondisi bushing (terminal isolator) dan kumparan (lilitan) pada trafo untuk memastikan komponen utama trafo dalam keadaan baik dan siap bekerja.', 'fas fa-transformer', '2026-04-21 00:11:44', '2026-04-21 00:11:44');
/*!40000 ALTER TABLE `master_hazards` ENABLE KEYS */;

-- Dumping structure for table ta-itenas-lab-april-26.master_hazard_analyses
CREATE TABLE IF NOT EXISTS `master_hazard_analyses` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `potensi_bahaya` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `severity` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `frequensi` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `mitigasi` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=67 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table ta-itenas-lab-april-26.master_hazard_analyses: ~58 rows (approximately)
DELETE FROM `master_hazard_analyses`;
/*!40000 ALTER TABLE `master_hazard_analyses` DISABLE KEYS */;
INSERT INTO `master_hazard_analyses` (`id`, `potensi_bahaya`, `severity`, `frequensi`, `mitigasi`, `created_at`, `updated_at`) VALUES
	(1, 'Kabel bertegangan tersentuh', '4', 'C', 'Eliminasi : Memastikan sumber listrik dalam kondisi OFF sebelum melakukan tracing kabel.\nSubstitusi : Menggunakan alat multimeter untuk medeteksi tegangan sebelum menyentuh kabel.\nPerancangan : Menyediakan isolasi kabel dan penutup panel yang baik.\nAdministrasi : Melakukan pengecekan tegangan sebelum melakukan pekerjaan pada kabel.\nAPD : Menggunakan sarung tangan isolasi.', '2026-04-20 23:56:40', '2026-04-20 23:56:40'),
	(2, 'Isolasi kabel rusak', '3', 'C', 'Eliminasi : Mengganti kabel yang memiliki isolasi rusak.\nSubstitusi : Menggunakan kabel dengan kualitas isolasi yang lebih baik.\nPerancangan : Menggunakan pelindung kabel atau conduit.\nAdministrasi : Melakukan pemeriksaan kondisi kabel sebelum praktikum.\nAPD : Menggunakan sarung tangan kerja.', '2026-04-20 23:56:40', '2026-04-20 23:56:40'),
	(3, 'Posisi kerja tidak ergonomi', '3', 'C', 'Eliminasi : Menghindari posisi kerja yang tidak stabil atau berbahaya.\nSubstitusi : Menggunakan alat bantu seperti tangga atau kursi kerja.\nPerancangan : Menyediakan area kerja yang cukup dan aman.\nAdministrasi : Mengatur posisi kerja yang aman saat melakukan tracing kabel.\nAPD : Menggunakan sepatu safety.', '2026-04-20 23:56:40', '2026-04-20 23:56:40'),
	(4, 'Terminal panel terbuka', '4', 'C', 'Eliminasi : Memastikan sumber listrik dalam kondisi OFF sebelum pemasangan instalasi.\nSubstitusi : Menggunakan terminal berisolasi untuk melindungi bagian konduktor dari sentuhan langsung.\nPerancangan : Menggunakan panel dengan penutup (panel cover) untuk melindungi terminal dari kontak langsung.\nAdministrasi : Melakukan pemasangan instalasi sesuai prosedur praktikum.\nAPD : Menggunakan sarung tangan isolasi.', '2026-04-20 23:56:40', '2026-04-20 23:56:40'),
	(5, 'Salah sambung kabel', '3', 'C', 'Eliminasi : Memastikan gamabr rangkaian dipahami sebelum pemasangan kabel.\nSubstitusi : Menggunakan kabel dengan kode warna sesuai standar.\nPerancangan : Menyediakan diagram rangkaian pada panel.\nAdministrasi : Melakukan pengecekan sambungan sebelum sumber dihidupkan.\nAPD : Menggunakan sarung tangan kerja.', '2026-04-20 23:56:40', '2026-04-20 23:56:40'),
	(6, 'Instalasi dalam keadaan bertegangan', '4', 'C', 'Eliminasi : Mematikan sumber listrik sebelum melakukan pemasangan instalasi.\nSubstitusi : Menggunakan saklar pemutus daya utama.\nPerancangan : Menyediakan indikator tegangan pada panel.\nAdministrasi : Memastikan tidak ada tegangan sebelum bekerja pada instalasi.\nAPD : Menggunakan sarung tangan isolasi.\n', '2026-04-20 23:56:40', '2026-04-20 23:56:40'),
	(7, 'Penempatan alat kerja tidak sesuai', '2', 'C', 'Eliminasi : Menghilangkan alat yang tidak digunakan dari area kerja.\nSubstitusi : Menggunakan tempat penyimpanan alat kerja.\nPerancangan : Menyediakan meja kerja atau toolbox.\nAdministrasi : Menjaga area kerja tetap rapi selama praktikum.\nAPD : Menggunakan sepatu safety.', '2026-04-20 23:56:40', '2026-04-20 23:56:40'),
	(8, 'Kabel terbuka', '4', 'C', 'Eliminasi : Menutup atau mengganti kabel yang terbuka.\nSubstitusi : Menggunakan kabel dengan isolasi yang baik.\nPerancangan : Menggunakan terminal box pada motor.\nAdministrasi : Melakukan pemeriksaan kabel sebelum pemasangan.\nAPD : Menggunakan sarung tangan isolasi.', '2026-04-20 23:56:40', '2026-04-20 23:56:40'),
	(9, 'Salah penyambungan kabel', '3', 'C', 'Eliminasi : Memastikan diagram sambungan motor dipahami sebelum pemasangan.\nSubstitusi : Menggunakan kabel dengan kode warna sesuai standar.\nPerancangan : Menyediakan diagram sambungan motor pada panel.\nAdministrasi : Melakukan pengecekan sambungan sebelum motor dijalankan.\nAPD : Menggunakan sarung tangan kerja.', '2026-04-20 23:56:40', '2026-04-20 23:56:40'),
	(10, 'Rangkaian bertegangan', '4', 'C', 'Eliminasi : Memastikan sumber listrik dimatikan sebelum melakukan pengecekan rangkaian.\nSubstitusi : Menggunakan alat penguji tegangan sebelum menyentuh rangkaian.\nPerancangan : Menyediakan panel kontrol dengan pemutus daya utama.\nAdministrasi : Melakukan pengujian rangkaian sesuai prosedur praktikum.\nAPD : Menggunakan sarung tangan isolasi.', '2026-04-20 23:56:40', '2026-04-20 23:56:40'),
	(11, 'Lonjakan arus awal', '3', 'C', 'Eliminasi : Memastikan rangkaian terpasang dengan benar sebelum pengujian.\nSubstitusi : Menggunakan pengaman seperti MCB atau fuse.\nPerancangan : Menyediakan sistem proteksi arus pada rangkaian.\nAdministrasi : Melakukan pemeriksaan rangkaian sebelum pengoperasian.\nAPD : Menggunakan sarung tangan kerja.', '2026-04-20 23:56:40', '2026-04-20 23:56:40'),
	(12, 'Penggunaan alat ukur yang salah', '4', 'B', 'Eliminasi : Menghindari penggunaan alat ukur yang tidak sesuai.\nSubstitusi : Menggunakan alat ukur sesuai dengan parameter pengujian.\nPerancangan : Menyediakan alat ukur dengan spesifikasi yang sesuai.\nAdministrasi : Mengikuti prosedur penggunaan alat ukur.\nAPD : Menggunakan kacamata pelindung.', '2026-04-20 23:56:40', '2026-04-20 23:56:40'),
	(13, 'Tidak menggunakan APD (Sarung tangan isolasi/kacamata)', '4', 'B', 'Eliminasi : Menghindari pekerjaan pada rangkaian listrik tanpa perlindungan.\nSubstitusi : Menggunakan APD yang sesuai dengan pekerjaan kelistrikan.\nPerancangan : Menyediakan APD pada area praktikum.\nAdministrasi : Mewajibkan penggunaan APD sebelum praktikum dimulai.\nAPD : Sarung tangan isolasi dan kacamata pelindung.', '2026-04-20 23:56:40', '2026-04-20 23:56:40'),
	(16, 'Penempatan barang kerja tidak sesuai', '2', 'C', 'Eliminasi : Menghilangkan barang yang tidak diperlukan dari area kerja.\nSubstitusi : Menggunakan tempat penyimpanan alat kerja.\nPerancangan : Menyediakan meja kerja yang cukup untuk perakitan instalasi.\nAdministrasi : Menjaga area kerja tetap rapi selama praktikum.\nAPD : Menggunakan sepatu safety', '2026-04-20 23:58:06', '2026-04-20 23:58:06'),
	(17, 'Salah pemasangan MCB', '3', 'C', 'Eliminasi : Memastikan jenis dan kapasitas MCB sesuai dengan rangkaian yang digunakan.\nSubstitusi : Menggunakan MCB dengan spesifikasi yang sesuai dengan kebutuhan rangkaian.\nPerancangan : Menyediakan diagram instalasi pada panel.\nAdministrasi : Melakukan pengecekan pemasangan MCB sebelum rangkaian dihubungkan ke sumber listrik.\nAPD : Menggunakan sarung tangan kerja.', '2026-04-20 23:58:06', '2026-04-20 23:58:06'),
	(18, 'Terminal terbuka', '4', 'C', 'Eliminasi : Memastikan sumber listrik dalam kondisi OFF sebelum pemasangan kabel pada terminal.\nSubstitusi : Menggunakan terminal dengan penutup isolasi.\nPerancangan : Menyediakan panel dengan penutup terminal.\nAdministrasi : Melakukan pemasangan instalasi sesuai prosedur praktikum.\nAPD : Menggunakan sarung tangan isolasi.', '2026-04-20 23:58:06', '2026-04-20 23:58:06'),
	(19, 'Sambungan terminal longgar', '3', 'C', 'Eliminasi : Memastikan semua sambungan terminal terpasang dengan kencang.\nSubstitusi : Menggunakan kabel dengan ukuran yang sesuai.\nPerancangan : Menggunakan terminal konektor yang sesuai standar instalasi listrik.\nAdministrasi : Melakukan pemeriksaan sambungan sebelum sumber listrik dihidupkan.\nAPD : Menggunakan sarung tangan kerja.', '2026-04-20 23:58:06', '2026-04-20 23:58:06'),
	(23, 'Koneksi Lilitan Motor Salah', '4', 'B', 'Eliminasi : Memastikan diagram sambungan motor dipahami sebelum melakukan penyambungan.\nSubstitusi : Menggunakan kabel dengan kode warna sesuai standar instalasi listrik.\nPerancangan : Menyediakan diagram gambar motor pada panel kontrol.\nAdministrasi : Melakukan pengecekan sambungan sebelum rangkaian dihubungkan ke sumber listrik.\nAPD : Menggunakan sarung tangan kerja.', '2026-04-20 23:59:12', '2026-04-20 23:59:12'),
	(24, 'Kegagalan Mekanik/Elektrikal Interlock', '4', 'B', 'Eliminasi : Menghindari pengoperasian rangkaian jika interlock tidak berfungsi dengan baik.\nSubstitusi : Menggunakan kontaktor dengan sistem interlock yang masih dalam kondisi baik.\nPerancangan : Menggunakan sistem interlock mekanik dan elektrikal pada rangkaian kontrol.\nAdministrasi : Melakukan pemeriksaan fungsi interlock sebelum pengujian rangkaian.\nAPD : Menggunakan sarung tangan kerja.', '2026-04-20 23:59:12', '2026-04-20 23:59:12'),
	(25, 'Motor Tidak Terlindungi (poros)', '4', 'C', 'Eliminasi : Menghindari pengoperasian motor tanpa pelindung poros.\nSubstitusi : Menggunakan pelindung poros motor.\nPerancangan : Menyediakan pelindung pada bagian poros motor.\nAdministrasi : Menjaga jarak dari bagian motor yang berputar saat pengujian.\nAPD : Menggunakan sarung tangan kerja dan sepatu safety.', '2026-04-20 23:59:12', '2026-04-20 23:59:12'),
	(26, 'Sentuhan pada Terminal Utama MCB 3 Fasa', '3', 'C', 'Eliminasi : Memastikan sumber listrik dimatikan sebelum melakukan pengecekan terminal.\nSubstitusi : Menggunakan multimeter untuk memastikan tidak terdapat tegangan pada terminal.\nPerancangan : Menggunakan panel dengan penutup terminal.\nAdministrasi : Melakukan pemeriksaan tegangan sebelum menyentuh terminal.\nAPD : Menggunakan sarung tangan isolasi.', '2026-04-20 23:59:12', '2026-04-20 23:59:12'),
	(27, 'Gangguan saat MCB 3 Fasa di-ON-kan', '4', 'A', 'Eliminasi : Memastikan rangkaian telah terpasang dengan benar sebelum menghidupkan MCB.\nSubstitusi : Menggunakan MCB dengan spesifikasi yang sesuai dengan rangkaian.\nPerancangan : Menyediakan sistem proteksi arus pada rangkaian.\nAdministrasi : Menjaga jarak dari panel saat proses pengujian.\nAPD : Menggunakan kacamata pelindung dan sarung tangan isolasi.', '2026-04-20 23:59:12', '2026-04-20 23:59:12'),
	(28, 'Kontak dengan motor saat berputar', '4', 'C', 'Eliminasi : Menghindari kontak langsung dengan motor saat beroperasi.\nSubstitusi : Menggunakan pelindung pada bagian poros motor.\nPerancangan : Menyediakan pelindung pada bagian yang berputar.\nAdministrasi : Mengamati motor dari jarak aman saat pengujian berlangsung.\nAPD : Menggunakan sarung tangan kerja dan sepatu safety.', '2026-04-20 23:59:12', '2026-04-20 23:59:12'),
	(29, 'Mengukur Arus Inrush tanpa APD', '4', 'B', 'Eliminasi : Menghindari pengukuran arus tanpa menggunakan perlindungan yang sesuai.\nSubstitusi : Menggunakan alat ukur yang sesuai seperti clamp meter.\nPerancangan : Menyediakan alat ukur dengan spesifikasi yang sesuai untuk pengukuran arus.\nAdministrasi : Melakukan pengukuran sesuai prosedur praktikum.\nAPD : Menggunakan sarung tangan isolasi dan kacamata pelindung.', '2026-04-20 23:59:12', '2026-04-20 23:59:12'),
	(30, 'Salah Koneksi Jumper/Kabel Daya ke Komponen Proteksi', '3', 'C', 'Eliminasi : Memastikan sumber listrik dalam kondisi mati sebelum perakitan rangkaian.\nSubstitusi : Menggunakan kabel dengan warna atau penandaan yang sesuai standar.\nPerancangan : Menggunakan terminal konektor dan panel rangkaian yang tertata.\nAdministrasi : Melakukan pengecekan rangkaian sebelum sumber listrik dihidupkan.\nAPD : Menggunakan sarung tangan kerja.', '2026-04-21 00:00:14', '2026-04-21 00:00:14'),
	(31, 'Salah Setting Komponen Proteksi', '3', 'C', 'Eliminasi : Menghindari pengaturan komponen proteksi tanpa memahami parameter yang digunakan.\nSubstitusi : Menggunakan komponen proteksi yang memiliki pengaturan yang jelas dan mudah dibaca.\nPerancangan : Menyediakan label atau petunjuk setting pada panel proteksi.\nAdministrasi : Melakukan pengaturan komponen sesuai prosedur praktikum.\nAPD : Menggunakan sarung tangan kerja.\n', '2026-04-21 00:00:14', '2026-04-21 00:00:14'),
	(32, 'Kondisi wiring yang berantakan', '2', 'C', 'Eliminasi : Menghilangkan kabel yang tidak digunakan pada rangkaian.\nSubstitusi : Menggunakan kabel dengan panjang yang sesuai kebutuhan.\nPerancangan : Menata jalur kabel dengan rapi.\nAdministrasi : Menjaga area kerja tetap rapi selama praktikum.\nAPD : Menggunakan sepatu safety.', '2026-04-21 00:00:14', '2026-04-21 00:00:14'),
	(33, 'Koneksi kabel Longgar', '3', 'C', 'Eliminasi : Memastikan semua sambungan kabel terpasang dengan benar sebelum pengoperasian.\nSubstitusi : Menggunakan kabel dengan ukuran yang sesuai standar.\nPerancangan : Menggunakan terminal konektor yang sesuai standar instalasi listrik.\nAdministrasi : Melakukan pengecekan sambungan kabel sebelum sumber dihidupkan.\nAPD : Menggunakan sarung tangan kerja.', '2026-04-21 00:00:14', '2026-04-21 00:00:14'),
	(34, 'Sumber ON saat merangkai', '4', 'B', 'Eliminasi : Memastikan sumber listrik dalam kondisi OFF saat merangkai rangkaian.\nSubstitusi : Menggunakan saklar atau pemutus sumber yang mudah dijangkau.\nPerancangan : Menyediakan indikator tegangan pada panel.\nAdministrasi : Mengikuti prosedur keselamatan sebelum merangkai rangkaian.\nAPD : Menggunakan sarung tangan isolasi.', '2026-04-21 00:00:14', '2026-04-21 00:00:14'),
	(35, 'Menyentuh Dummy Load yang Panas', '2', 'C', 'Eliminasi : Menghindari menyentuh dummy load saat sedang beroperasi.\nSubstitusi : Menggunakan dummy load dengan pelindung panas.\nPerancangan : Menyediakan pelindung atau penutup pada dummy load.\nAdministrasi : Memberikan peringatan bahwa dummy load dapat menjadi panas saat digunakan.\nAPD : Menggunakan sarung tangan tahan panas.', '2026-04-21 00:00:14', '2026-04-21 00:00:14'),
	(37, 'Melakukan Koreksi Rangkaian saat sistem masih ON', '4', 'A', 'Eliminasi : Mematikan sumber listrik sebelum melakukan perubahan rangkaian.\nSubstitusi : Menggunakan saklar pemutus daya sebelum melakukan perbaikan rangkaian.\nPerancangan : Menyediakan panel kontrol dengan pemutus daya utama.\nAdministrasi : Melakukan pengecekan bahwa sistem sudah tidak bertegangan sebelum melakukan koreksi.\nAPD : Menggunakan sarung tangan isolasi.', '2026-04-21 00:00:14', '2026-04-21 00:00:14'),
	(38, 'Kebisingan keras saat MCB trip', '2', 'D', 'Eliminasi : Menghindari posisi terlalu dekat dengan panel saat pengujian.\nSubstitusi : Menggunakan komponen proteksi dengan tingkat kebisingan lebih rendah.\nPerancangan : Menyediakan penutup pelindung transparan untuk meredam suara.\nAdministrasi : Memberikan pemberitahuan sebelum pengujian proteksi dilakukan.\nAPD : Menggunakan pelindung telinga jika diperlukan.', '2026-04-21 00:00:14', '2026-04-21 00:00:14'),
	(39, 'Sudut bodi motor yang tajam', '2', 'B', 'Eliminasi : Menghilangkan bagian tajam pada bodi motor sebelum digunakan praktikum.\nSubstitusi : Menggunakan motor dengan kondisi casing yang lebih baik.\nPerancangan : Menambahkan pelindung pada sudut casing motor.\nAdministrasi : Memberikan instruksi kepada praktikan agar berhati-hati saat memegang motor.\nAPD : Menggunakan sarung tangan kerja.\n', '2026-04-21 00:01:02', '2026-04-21 00:01:02'),
	(40, 'Motor yang besar dan berat', '3', 'B', 'Eliminasi : Menghindari pemindahan motor secara manual jika tidak diperlukan.\nSubstitusi : Menggunakan motor dengan ukuran lebih kecil untuk praktikum.\nPerancangan : Menyediakan meja kerja atau dudukan motor yang stabil.\nAdministrasi : Mengangkat motor dengan dua orang dan mengikuti prosedur pemindahan peralatan.\nAPD : Menggunakan sarung tangan kerja dan sepatu safety', '2026-04-21 00:01:02', '2026-04-21 00:01:02'),
	(41, 'Tegangan yang diuji tinggi', '3', 'B', 'Eliminasi : Memastikan motor tidak terhubung dengan sumber listrik sebelum pengujian.\nSubstitusi : Menggunakan alat ukur dengan kondisi kabel yang baik dan isolasi yang baik.\nPerancangan : Menggunakan kabel pengujian dengan isolasi yang baik.\nAdministrasi : Mengikuti SOP pengujian resistansi isolasi motor listrik.\nAPD : Menggunakan sarung tangan isolasi.', '2026-04-21 00:01:02', '2026-04-21 00:01:02'),
	(42, 'Muatan listrik tersisa pada belitan motor setelah pengujian', '3', 'B', 'Eliminasi : Menghilangkan muatan listrik dengan melakukan discharge pada terminal motor.\nSubstitusi : Menggunakan kabel grounding untuk proses pembuangan muatan listrik.\nPerancangan : Menyediakan titik grounding pada meja praktikum.\nAdministrasi : Melakukan prosedur discharge setelah pengujian.\nAPD : Menggunakan sarung tangan isolasi.', '2026-04-21 00:01:02', '2026-04-21 00:01:02'),
	(43, 'Probe pada alat ukur menyentuh bagian konduktor lain', '2', 'B', 'Eliminasi : Menghindari penempatan probe secara sembarangan pada terminal motor.\nSubstitusi : Menggunakan probe alat ukur dengan ujung isolasi yang baik.\nPerancangan : Menggunakan terminal pengujian yang jelas dan terpisah.\nAdministrasi : Memastikan pengukuran dilakukan sesuai prosedur praktikum.\nAPD : Menggunakan sarung tangan kerja.', '2026-04-21 00:01:02', '2026-04-21 00:01:02'),
	(44, 'Terminal motor terbuka saat pemasangan kabel', '3', 'C', 'Eliminasi : Memastikan sumber listrik dalam kondisi mati sebelum pemasangan kabel.\nSubstitusi : Menggunakan terminal dengan penutup pelindung.\nPerancangan : Menyediakan terminal box yang tertutup.\nAdministrasi : Mengikuti prosedur pemasangan kabel motor.\nAPD : Menggunakan sarung tangan isolasi.\n', '2026-04-21 00:01:02', '2026-04-21 00:01:02'),
	(45, 'Sambungan kabel tidak kencang', '3', 'B', 'Eliminasi : Memastikan semua sambungan kabel sudah terpasang dengan baik sebelum pengujian.\nSubstitusi : Menggunakan kabel dengan ukuran yang sesuai.\nPerancangan : Menggunakan terminal konektor yang sesuai standar.\nAdministrasi : Melakukan pemeriksaan sambungan sebelum motor dioperasikan.\nAPD : Menggunakan sarung tangan kerja.', '2026-04-21 00:01:02', '2026-04-21 00:01:02'),
	(46, 'Poros motor berputar', '3', 'C', 'Eliminasi : Menjauhkan tangan dari poros motor saat pengujian.\nSubstitusi : Menggunakan pelindung poros motor jika tersedia.\nPerancangan : Menyediakan pelindung pada bagian poros motor.\nAdministrasi : Memberikan peringatan kepada mahasiswa saat motor beroperasi.\nAPD : Menggunakan sarung tangan kerja.', '2026-04-21 00:01:02', '2026-04-21 00:01:02'),
	(47, 'Motor bergetar saat start', '2', 'B', 'Eliminasi : Memastikan motor terpasang dengan baik pada dudukan sebelum dijalankan.\nSubstitusi : Menggunakan dudukan motor yang lebih stabil.\nPerancangan : Menyediakan dudukan motor yang kokoh dan rata.\nAdministrasi : Memeriksa posisi motor sebelum pengujian dilakukan.\nAPD : Menggunakan sepatu safety.\n', '2026-04-21 00:01:02', '2026-04-21 00:01:02'),
	(48, 'Salah Koneksi Kabel ke Terminal Blok (Terutama pada fasa R, S, T)', '4', 'C', 'Eliminasi : Memastikan sumber listrik dalam kondisi OFF sebelum melakukan penyambungan kabel.\nSubstitusi : Menggunakan kabel dengan kode warna sesuai standar fasa.\nPerancangan : Menyediakan diagram rangkaian pada panel atau meja praktikum.\nAdministrasi : Melakukan pengecekan sambungan kabel sebelum rangkaian dihubungkan ke sumber listrik.\nAPD : Menggunakan sarung tangan isolasi.', '2026-04-21 00:01:45', '2026-04-21 00:01:45'),
	(50, 'Beban Berlebihan pada Rangkaian (jika terlalu banyak lampu pijar dinyalakan)', '3', 'C', 'Eliminasi : Menghindari penggunaan beban yang melebihi kapasitas rangkaian.\nSubstitusi : Menggunakan beban dengan daya yang sesuai dengan kapasitas rangkaian.\nPerancangan : Menyediakan sistem proteksi seperti MCB pada rangkaian.\nAdministrasi : Menghidupkan beban secara bertahap saat pengujian.\nAPD : Menggunakan sarung tangan isolasi.', '2026-04-21 00:01:45', '2026-04-21 00:01:45'),
	(52, 'Penggunaan Alat Ukur Rusak atau tidak terkalibrasi', '3', 'B', 'Eliminasi : Tidak menggunakan alat ukur yang rusak atau tidak berfungsi dengan baik.\nSubstitusi : Menggunakan alat ukur yang telah dikalibrasi.\nPerancangan : Menyediakan alat ukur dengan spesifikasi yang sesuai dengan pengujian.\nAdministrasi : Memeriksa kondisi alat ukur sebelum digunakan.\nAPD : Menggunakan kacamata pelindung.', '2026-04-21 00:01:45', '2026-04-21 00:01:45'),
	(53, 'Mencoba Memperbaiki Wiring saat rangkaian ON', '4', 'A', 'Eliminasi : Mematikan sumber listrik sebelum melakukan perbaikan wiring.\nSubstitusi : Matikan dulu sumber listrik menggunakan MCB sebelum melakukan koreksi rangkaian.\nPerancangan : Panel dilengkapi MCB utama sebagai pemutus daya rangkaian.\nAdministrasi : Memastikan rangkaian tidak bertegangan sebelum melakukan perubahan pada wiring.\nAPD : Menggunakan sarung tangan isolasi.', '2026-04-21 00:01:45', '2026-04-21 00:01:45'),
	(54, 'Kondisi kabel alat ukur (Megger/Multimeter) terkelupas', '3', 'C', 'Eliminasi : Tidak menggunakan alat ukur dengan kabel yang rusak atau terkelupas.\nSubstitusi : Mengganti kabel probe atau alat ukur dengan yang masih layak pakai.\nPerancangan : Menggunakan alat ukur dengan isolasi kabel standar.\nAdministrasi : Melakukan inspeksi alat ukur sebelum praktikum.\nAPD : Menggunakan sarung tangan isolasi.', '2026-04-21 00:02:39', '2026-04-21 00:02:39'),
	(55, 'Alat uji tidak terkalibrasi atau rusak', '3', 'B', 'Eliminasi : Tidak menggunakan alat ukur yang rusak.\nSubstitusi : Menggunakan alat ukur yang telah dikalibrasi.\nPerancangan : Menyediakan alat ukur dengan spesifikasi sesuai pengujian.\nAdministrasi : Melakukan pengecekan dan kalibrasi alat secara berkala.\nAPD : Menggunakan kacamata pelindung.', '2026-04-21 00:02:39', '2026-04-21 00:02:39'),
	(56, 'Area kerja sempit atau licin', '2', 'C', 'Eliminasi : Merapikan area kerja dari benda yang mengganggu.\nSubstitusi : Menggunakan sepatu anti slip pada area kerja.\nPerancangan : Menyediakan ruang kerja yang cukup untuk kegiatan praktikum.\nAdministrasi : Menjaga area kerja tetap rapi dan aman.\nAPD : Menggunakan sepatu safety.', '2026-04-21 00:02:39', '2026-04-21 00:02:39'),
	(57, 'Malfungsi mekanik pada tuas pemutar kunci', '2', 'C', 'Eliminasi : Tidak mengoperasikan kubikel yang mengalami kerusakan mekanik.\nSubstitusi : Menggunakan peralatan kubikel yang berfungsi dengan baik.\nPerancangan : Menyediakan sistem interlock mekanik pada kubikel.\nAdministrasi : Melakukan pemeriksaan kondisi kubikel sebelum operasi.\nAPD : Menggunakan sarung tangan kerja.', '2026-04-21 00:02:39', '2026-04-21 00:02:39'),
	(58, 'Timbulnya bunga api (Arc Flash) saat pemutusan/penyambungan', '5', 'B', 'Eliminasi : Menghindari pengoperasian kubikel saat terdapat gangguan pada sistem.\nSubstitusi : Menggunakan peralatan switching dengan proteksi arc flash.\nPerancangan : Kubikel dilengkapi sistem proteksi dan penutup panel yang aman.\nAdministrasi : Mengoperasikan kubikel sesuai prosedur SOP.\nAPD : Menggunakan face shield, sarung tangan isolasi, dan wearpack.', '2026-04-21 00:02:39', '2026-04-21 00:02:39'),
	(59, 'Kesalahan urutan pengoperasian (SOP tidak urut)', '5', 'B', 'Eliminasi : Menghindari pengoperasian tanpa memahami prosedur.\nSubstitusi : Menggunakan panduan urutan operasi yang jelas.\nPerancangan : Menyediakan sistem interlock pada kubikel untuk mencegah kesalahan operasi.\nAdministrasi : Memberikan pelatihan pengoperasian kubikel kepada mahasiswa.\nAPD : Menggunakan sarung tangan isolasi.', '2026-04-21 00:02:39', '2026-04-21 00:02:39'),
	(60, 'Melepas ES saat sistem ternyata masih bertegangan', '5', 'B', 'Eliminasi : Memastikan sistem sudah tidak bertegangan sebelum melepas ES.\nSubstitusi : Menggunakan multimeter untuk mendeteksi tegangan sebelum pekerjaan dilakukan.\nPerancangan : Menyediakan interlock pada earthing switch.\nAdministrasi : Melakukan pengecekan status tegangan sebelum pekerjaan.\nAPD : Menggunakan sarung tangan isolasi dan sepatu safety.', '2026-04-21 00:02:39', '2026-04-21 00:02:39'),
	(61, 'Kegagalan kontak pentanahan', '4', 'B', 'Eliminasi : Tidak menggunakan sistem pentanahan yang rusak.\nSubstitusi : Menggunakan konduktor grounding dengan kualitas baik.\nPerancangan : Menyediakan sistem grounding yang sesuai standar.\nAdministrasi : Melakukan inspeksi sistem pentanahan secara berkala.\nAPD : Menggunakan sarung tangan isolasi.', '2026-04-21 00:02:39', '2026-04-21 00:02:39'),
	(62, 'Menyentuh terminal/bushing trafo saat alat sedang inject tegangan', '4', 'C', 'Eliminasi : Tidak menyentuh bagian bertegangan saat pengujian.\nSubstitusi : Menggunakan probe pengujian dengan isolasi yang baik.\nPerancangan : Menyediakan area pengujian dengan pembatas keamanan.\nAdministrasi : Memberikan instruksi keselamatan sebelum pengujian.\nAPD : Menggunakan sarung tangan isolasi dan kacamata pelindung.', '2026-04-21 00:02:39', '2026-04-21 00:02:39'),
	(63, 'Kabel probe Megger tidak terpasang kencang (longgar)', '3', 'C', 'Eliminasi : Tidak menggunakan kabel pengujian yang longgar atau rusak.\nSubstitusi : Menggunakan kabel probe yang sesuai standar alat.\nPerancangan : Menggunakan konektor pengujian dengan sistem pengunci.\nAdministrasi : Memeriksa sambungan kabel sebelum pengujian.\nAPD : Menggunakan sarung tangan isolasi.', '2026-04-21 00:02:39', '2026-04-21 00:02:39'),
	(64, 'Belum melepas titik netral trafo ke tanah sebelum diuji', '3', 'B', 'Eliminasi : Menghilangkan kondisi pengujian saat netral masih terhubung ke tanah dengan memastikan netral sudah dilepas sebelum pengujian dimulai\nSubstitusi : Menggunakan metode atau alat uji yang memiliki sistem proteksi internal terhadap arus balik (misalnya alat uji dengan isolasi tinggi atau proteksi grounding otomatis)\nPerancangan : Memasang sistem interlock sehingga pengujian tidak dapat dilakukan jika netral masih terhubung ke grounding\nAdministrasi : Melakukan checklist sebelum kerja (pre-job checklist)\nAPD : Menggunakan sarung tangan isolasi listrik, sepatu safety, helm safety, kacamata pelindung', '2026-04-21 00:02:39', '2026-04-21 00:02:39'),
	(65, 'Posisi kerja terlalu dekat dengan bagian bertegangan', '5', 'B', 'Eliminasi : Menjaga jarak aman dari bagian yang bertegangan.\nSubstitusi : Menggunakan alat ukur dengan probe yang lebih panjang.\nPerancangan : Menyediakan pembatas area kerja di sekitar trafo.\nAdministrasi : Mengatur posisi kerja mahasiswa saat pengukuran.\nAPD : Menggunakan sarung tangan isolasi dan sepatu safety.', '2026-04-21 00:02:39', '2026-04-21 00:02:39'),
	(66, 'Kebocoran isolator/bushing yang sudah retak', '4', 'B', 'Eliminasi : Tidak menggunakan peralatan dengan isolator yang rusak.\nSubstitusi : Mengganti bushing yang mengalami kerusakan.\nPerancangan : Menggunakan isolator dengan standar tegangan yang sesuai.\nAdministrasi : Melakukan inspeksi kondisi bushing sebelum pengukuran.\nAPD : Menggunakan sarung tangan isolasi dan kacamata pelindung.', '2026-04-21 00:02:39', '2026-04-21 00:02:39');
/*!40000 ALTER TABLE `master_hazard_analyses` ENABLE KEYS */;

-- Dumping structure for table ta-itenas-lab-april-26.master_instructions
CREATE TABLE IF NOT EXISTS `master_instructions` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `icon` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table ta-itenas-lab-april-26.master_instructions: ~18 rows (approximately)
DELETE FROM `master_instructions`;
/*!40000 ALTER TABLE `master_instructions` DISABLE KEYS */;
INSERT INTO `master_instructions` (`id`, `title`, `description`, `icon`, `created_at`, `updated_at`) VALUES
	(1, 'Persiapan Alat dan Bahan', 'Siapkan semua alat dan bahan yang diperlukan sesuai dengan prosedur praktikum. Pastikan alat dalam kondisi bersih dan siap digunakan.', 'fas fa-tools', '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(2, 'Pemeriksaan Keselamatan', 'Periksa kondisi laboratorium, pastikan fume hood berfungsi dengan baik, dan siapkan APD yang diperlukan.', 'fas fa-shield-alt', '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(3, 'Pembuatan Larutan', 'Buat larutan dengan konsentrasi yang tepat menggunakan labu ukur dan pipet volume. Pastikan akurasi pengukuran.', 'fas fa-flask', '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(4, 'Pemanasan Larutan', 'Panaskan larutan menggunakan hot plate atau water bath pada suhu yang ditentukan. Monitor suhu secara berkala.', 'fas fa-thermometer-half', '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(5, 'Pengukuran pH', 'Ukur pH larutan menggunakan pH meter yang telah dikalibrasi. Catat hasil pengukuran dengan teliti.', 'fas fa-vial', '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(6, 'Titrasi', 'Lakukan titrasi menggunakan buret dan indikator yang sesuai. Titik akhir titrasi harus jelas terlihat.', 'fas fa-tint', '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(7, 'Penyaringan', 'Saring larutan menggunakan corong dan kertas saring. Pastikan filtrat jernih dan bebas dari partikel.', 'fas fa-filter', '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(8, 'Pengeringan', 'Keringkan endapan menggunakan oven pada suhu yang ditentukan. Timbang hingga berat konstan.', 'fas fa-sun', '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(9, 'Pencatatan Data', 'Catat semua hasil pengamatan, pengukuran, dan perhitungan dengan rapi dan sistematis.', 'fas fa-clipboard-list', '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(10, 'Pembersihan Alat', 'Bersihkan semua alat yang digunakan dengan air dan deterjen. Keringkan dan simpan pada tempatnya.', 'fas fa-broom', '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(11, 'Pembuangan Limbah', 'Buang limbah kimia sesuai dengan prosedur yang aman. Jangan membuang ke saluran pembuangan biasa.', 'fas fa-trash-alt', '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(12, 'Evaluasi Hasil', 'Evaluasi hasil praktikum, bandingkan dengan teori, dan buat kesimpulan berdasarkan data yang diperoleh.', 'fas fa-chart-line', '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(13, 'Persiapan Alat', 'Pastikan semua alat dalam kondisi baik dan siap digunakan', NULL, '2025-10-17 23:10:46', '2025-10-17 23:10:46'),
	(14, 'Gunakan APD', 'Gunakan Alat Pelindung Diri seperti sarung tangan dan kacamata safety', NULL, '2025-10-17 23:10:46', '2025-10-17 23:10:46'),
	(15, 'Periksa Tegangan', 'Periksa tegangan listrik sebelum menyalakan perangkat', NULL, '2025-10-17 23:10:46', '2025-10-17 23:10:46'),
	(16, 'Posisi Duduk Ergonomis', 'Atur posisi duduk dan layar agar ergonomis', NULL, '2025-10-17 23:10:46', '2025-10-17 23:10:46'),
	(17, 'Persiapan Alat', 'Pastikan semua alat dalam kondisi baik dan siap digunakan', NULL, NULL, NULL),
	(18, 'Pemeriksaan Keselamatan', 'Siapkan dan Gunakan Alat Pelindung Diri', NULL, NULL, NULL);
/*!40000 ALTER TABLE `master_instructions` ENABLE KEYS */;

-- Dumping structure for table ta-itenas-lab-april-26.master_items
CREATE TABLE IF NOT EXISTS `master_items` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `master_items_name_unique` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=18 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table ta-itenas-lab-april-26.master_items: ~17 rows (approximately)
DELETE FROM `master_items`;
/*!40000 ALTER TABLE `master_items` DISABLE KEYS */;
INSERT INTO `master_items` (`id`, `name`, `description`, `created_at`, `updated_at`) VALUES
	(1, 'Clamp Ammeter', 'Arus hingga 1000 A AC/DC, tegangan hingga 600 V, fitur True RMS', '2026-04-22 16:24:34', '2026-04-22 16:24:34'),
	(2, 'Multi Tester Digital', 'Tegangan AC/DC hingga 1000 V, arus hingga 10 A, resistansi hingga MÎ©, auto range', '2025-10-17 23:10:46', '2026-04-22 16:34:34'),
	(3, 'Test Pen', 'Deteksi tegangan 100â€“500 V AC', '2025-10-14 15:06:03', '2026-04-22 16:26:06'),
	(4, 'Obeng (+/-)', 'Bahan baja, isolasi hingga 1000 V', '2025-10-14 15:06:03', '2026-04-22 16:26:30'),
	(5, 'Tang Kombinasi', 'Panjang 6â€“8 inci, bahan baja, fungsi ', '2025-10-14 15:06:03', '2026-04-22 16:26:55'),
	(6, 'Crimping Tool', 'Untuk kabel 1.5â€“10 mmÂ², bahan baja', '2025-10-14 15:06:03', '2026-04-22 16:27:27'),
	(7, 'Insulation Tester (Megger)', 'Tegangan AC/DC hingga 1000 V, arus hingga 10 A, resistansi hingga MÎ©, auto range', '2025-10-14 15:06:03', '2026-04-22 16:28:13'),
	(8, 'Ground Tester', 'Arus hingga 1000 A', '2025-10-14 15:06:03', '2026-04-22 16:28:54'),
	(9, 'Tang Kupas', 'Kapasitas 0.5â€“6 mmÂ²', '2025-10-14 15:06:03', '2026-04-22 16:29:16'),
	(10, 'Tang Potong', 'Bahan baja, panjang Â±6 inci', '2025-10-14 15:06:03', '2026-04-22 16:29:42'),
	(11, 'Wattmeter / Power Meter', 'Pengukuran daya hingga kW', '2025-10-14 15:06:03', '2026-04-22 16:30:03'),
	(12, 'Power Analyzer', 'Analisis harmonik, faktor daya, dan kualitas daya listrik', '2025-10-14 15:06:03', '2026-04-22 16:30:21'),
	(13, 'Insulation Tester (HV Megger)', 'Tegangan uji hingga 5 kV, resistansi isolasi hingga GÎ©', '2025-10-14 15:06:03', '2026-04-22 16:30:42'),
	(14, 'Hot Stick', 'Tongkat isolasi untuk tegangan hingga â‰¥20 kV', '2025-10-14 15:06:03', '2026-04-22 16:31:03'),
	(15, 'Multi Tester Analog', 'Pengukuran tegangan AC/DC hingga 1000 V, arus hingga 10 A, resistansi hingga MÎ©, display jarum analog (skala)', NULL, NULL),
	(16, 'Metrel', 'Alat uji instalasi listrik multifungsi (tegangan, resistansi isolasi, grounding, impedansi loop), standar IEC 61557, display digital', NULL, NULL),
	(17, 'Tang Lancip', 'Panjang 6â€“8 inci, ujung runcing panjang, bahan baja', NULL, NULL);
/*!40000 ALTER TABLE `master_items` ENABLE KEYS */;

-- Dumping structure for table ta-itenas-lab-april-26.migrations
CREATE TABLE IF NOT EXISTS `migrations` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `migration` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `batch` int(11) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=27 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table ta-itenas-lab-april-26.migrations: ~26 rows (approximately)
DELETE FROM `migrations`;
/*!40000 ALTER TABLE `migrations` DISABLE KEYS */;
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
	(1, '0001_01_01_000000_create_users_table', 1),
	(2, '0001_01_01_000001_create_cache_table', 1),
	(3, '0001_01_01_000002_create_jobs_table', 1),
	(4, '2025_10_12_203342_create_master_items_table', 1),
	(5, '2025_10_12_225803_create_master_hazards_table', 1),
	(6, '2025_10_12_230147_create_master_instructions_table', 1),
	(7, '2025_10_12_230359_create_labs_table', 1),
	(8, '2025_10_12_230817_create_courses_table', 1),
	(9, '2025_10_14_015612_create_practicums_table', 1),
	(10, '2025_10_14_015631_create_practicum_instruction_table', 1),
	(11, '2025_10_14_015640_create_practicum_hazard_table', 1),
	(12, '2025_10_14_015649_create_practicum_item_table', 1),
	(13, '2025_10_14_022419_create_logbooks_table', 1),
	(14, '2025_10_14_142624_create_master_hazard_analyses_table', 1),
	(15, '2025_10_14_145240_create_practicum_hazard_analysis_table', 1),
	(16, '2025_10_15_170750_create_admin_logs_table', 2),
	(17, '2025_10_15_183929_add_qr_code_to_practicums_table', 3),
	(18, '2025_10_16_154937_drop_k3_analysis_from_practicums_table', 4),
	(19, '2025_11_20_000001_add_qr_code_to_labs_table', 5),
	(20, '2025_11_20_000002_add_progress_to_logbooks_table', 5),
	(21, '2026_04_20_000001_create_safety_checklist_items_table', 5),
	(22, '2025_10_14_022420_create_logbook_entries_table', 6),
	(23, '2025_10_14_022421_remove_progress_from_logbooks_table', 6),
	(24, '2025_10_14_022422_add_unique_constraint_to_logbooks_table', 6),
	(25, '2026_04_22_122321_modify_practicum_item_table_add_required_remove_quantity', 6),
	(26, '2026_04_22_123037_add_quantity_back_to_practicum_item_table', 6);
/*!40000 ALTER TABLE `migrations` ENABLE KEYS */;

-- Dumping structure for table ta-itenas-lab-april-26.password_reset_tokens
CREATE TABLE IF NOT EXISTS `password_reset_tokens` (
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table ta-itenas-lab-april-26.password_reset_tokens: ~0 rows (approximately)
DELETE FROM `password_reset_tokens`;
/*!40000 ALTER TABLE `password_reset_tokens` DISABLE KEYS */;
/*!40000 ALTER TABLE `password_reset_tokens` ENABLE KEYS */;

-- Dumping structure for table ta-itenas-lab-april-26.practicums
CREATE TABLE IF NOT EXISTS `practicums` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `course_id` bigint(20) unsigned NOT NULL,
  `qr_code` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `qr_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `qr_code_path` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `practicums_course_id_foreign` (`course_id`),
  CONSTRAINT `practicums_course_id_foreign` FOREIGN KEY (`course_id`) REFERENCES `courses` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table ta-itenas-lab-april-26.practicums: ~7 rows (approximately)
DELETE FROM `practicums`;
/*!40000 ALTER TABLE `practicums` DISABLE KEYS */;
INSERT INTO `practicums` (`id`, `title`, `course_id`, `qr_code`, `qr_url`, `qr_code_path`, `created_at`, `updated_at`) VALUES
	(1, 'Praktikum Instalasi Listrik Tenaga', 1, 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=http%3A%2F%2F127.0.0.1%3A8000%2Fpracticum%2F1', 'http://127.0.0.1:8000/practicum/1', NULL, '2025-10-16 16:06:52', '2025-10-16 17:04:24'),
	(2, 'Praktikum Instalasi Listrik Industri', 1, 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=http%3A%2F%2F127.0.0.1%3A8000%2Fpracticum%2F2', 'http://127.0.0.1:8000/practicum/2', NULL, '2025-10-17 17:36:48', '2025-10-17 17:37:04'),
	(3, 'Praktikum Proteksi Tegangan Rendah', 1, 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=http%3A%2F%2F127.0.0.1%3A8000%2Fpracticum%2F3', 'http://127.0.0.1:8000/practicum/3', NULL, '2025-10-17 23:10:46', '2025-10-17 23:23:54'),
	(4, 'Praktikum Teknik Perawatan Dan Perbaikan', 1, 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=http%3A%2F%2F127.0.0.1%3A8000%2Fpracticum%2F4', 'http://127.0.0.1:8000/practicum/4', NULL, '2025-10-17 23:10:46', '2025-10-17 23:23:54'),
	(5, 'Praktikum Instalasi Listrik Penerangan', 1, 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=http%3A%2F%2F127.0.0.1%3A8000%2Fpracticum%2F5', 'http://127.0.0.1:8000/practicum/5', NULL, '2025-10-17 23:10:46', '2025-10-17 23:23:54'),
	(8, 'Praktikum Instalasi Tegangan Menengah', 6, 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=http%3A%2F%2F127.0.0.1%3A8000%2Fpracticum%2F8', 'http://127.0.0.1:8000/practicum/8', NULL, '2025-10-17 23:14:50', '2025-10-17 23:23:54'),
	(9, 'Praktikum Pengukuran Sistem Tenaga', 6, 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=http%3A%2F%2F127.0.0.1%3A8000%2Fpracticum%2F9', 'http://127.0.0.1:8000/practicum/9', NULL, '2025-10-17 23:14:50', '2025-10-17 23:23:54');
/*!40000 ALTER TABLE `practicums` ENABLE KEYS */;

-- Dumping structure for table ta-itenas-lab-april-26.practicum_hazard
CREATE TABLE IF NOT EXISTS `practicum_hazard` (
  `practicum_id` bigint(20) unsigned NOT NULL,
  `master_hazard_id` bigint(20) unsigned NOT NULL,
  PRIMARY KEY (`practicum_id`,`master_hazard_id`),
  KEY `practicum_hazard_master_hazard_id_foreign` (`master_hazard_id`),
  CONSTRAINT `practicum_hazard_master_hazard_id_foreign` FOREIGN KEY (`master_hazard_id`) REFERENCES `master_hazards` (`id`) ON DELETE CASCADE,
  CONSTRAINT `practicum_hazard_practicum_id_foreign` FOREIGN KEY (`practicum_id`) REFERENCES `practicums` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table ta-itenas-lab-april-26.practicum_hazard: ~27 rows (approximately)
DELETE FROM `practicum_hazard`;
/*!40000 ALTER TABLE `practicum_hazard` DISABLE KEYS */;
INSERT INTO `practicum_hazard` (`practicum_id`, `master_hazard_id`) VALUES
	(1, 1),
	(1, 2),
	(1, 3),
	(1, 4),
	(2, 7),
	(2, 8),
	(2, 9),
	(3, 10),
	(3, 11),
	(3, 12),
	(3, 13),
	(4, 14),
	(4, 15),
	(4, 17),
	(4, 18),
	(4, 19),
	(5, 4),
	(5, 5),
	(5, 6),
	(8, 23),
	(8, 24),
	(8, 25),
	(8, 26),
	(8, 27),
	(9, 20),
	(9, 21),
	(9, 22);
/*!40000 ALTER TABLE `practicum_hazard` ENABLE KEYS */;

-- Dumping structure for table ta-itenas-lab-april-26.practicum_hazard_analysis
CREATE TABLE IF NOT EXISTS `practicum_hazard_analysis` (
  `practicum_id` bigint(20) unsigned NOT NULL,
  `master_hazard_analysis_id` bigint(20) unsigned NOT NULL,
  PRIMARY KEY (`practicum_id`,`master_hazard_analysis_id`),
  KEY `practicum_hazard_analysis_master_hazard_analysis_id_foreign` (`master_hazard_analysis_id`),
  CONSTRAINT `practicum_hazard_analysis_master_hazard_analysis_id_foreign` FOREIGN KEY (`master_hazard_analysis_id`) REFERENCES `master_hazard_analyses` (`id`) ON DELETE CASCADE,
  CONSTRAINT `practicum_hazard_analysis_practicum_id_foreign` FOREIGN KEY (`practicum_id`) REFERENCES `practicums` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table ta-itenas-lab-april-26.practicum_hazard_analysis: ~66 rows (approximately)
DELETE FROM `practicum_hazard_analysis`;
/*!40000 ALTER TABLE `practicum_hazard_analysis` DISABLE KEYS */;
INSERT INTO `practicum_hazard_analysis` (`practicum_id`, `master_hazard_analysis_id`) VALUES
	(1, 1),
	(1, 2),
	(1, 3),
	(1, 4),
	(1, 5),
	(1, 6),
	(1, 7),
	(1, 8),
	(1, 9),
	(1, 10),
	(1, 11),
	(1, 12),
	(1, 13),
	(2, 23),
	(2, 24),
	(2, 25),
	(2, 26),
	(2, 27),
	(2, 28),
	(2, 29),
	(3, 12),
	(3, 30),
	(3, 31),
	(3, 32),
	(3, 33),
	(3, 34),
	(3, 35),
	(3, 37),
	(3, 38),
	(4, 39),
	(4, 40),
	(4, 41),
	(4, 42),
	(4, 43),
	(4, 44),
	(4, 45),
	(4, 46),
	(4, 47),
	(5, 2),
	(5, 5),
	(5, 10),
	(5, 12),
	(5, 13),
	(5, 16),
	(5, 17),
	(5, 18),
	(5, 19),
	(8, 54),
	(8, 55),
	(8, 56),
	(8, 57),
	(8, 58),
	(8, 59),
	(8, 60),
	(8, 61),
	(8, 62),
	(8, 63),
	(8, 64),
	(8, 65),
	(8, 66),
	(9, 32),
	(9, 37),
	(9, 48),
	(9, 50),
	(9, 52),
	(9, 53);
/*!40000 ALTER TABLE `practicum_hazard_analysis` ENABLE KEYS */;

-- Dumping structure for table ta-itenas-lab-april-26.practicum_instruction
CREATE TABLE IF NOT EXISTS `practicum_instruction` (
  `practicum_id` bigint(20) unsigned NOT NULL,
  `master_instruction_id` bigint(20) unsigned NOT NULL,
  `step_number` int(11) NOT NULL,
  PRIMARY KEY (`practicum_id`,`master_instruction_id`),
  KEY `practicum_instruction_master_instruction_id_foreign` (`master_instruction_id`),
  CONSTRAINT `practicum_instruction_master_instruction_id_foreign` FOREIGN KEY (`master_instruction_id`) REFERENCES `master_instructions` (`id`) ON DELETE CASCADE,
  CONSTRAINT `practicum_instruction_practicum_id_foreign` FOREIGN KEY (`practicum_id`) REFERENCES `practicums` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table ta-itenas-lab-april-26.practicum_instruction: ~14 rows (approximately)
DELETE FROM `practicum_instruction`;
/*!40000 ALTER TABLE `practicum_instruction` DISABLE KEYS */;
INSERT INTO `practicum_instruction` (`practicum_id`, `master_instruction_id`, `step_number`) VALUES
	(1, 17, 1),
	(1, 18, 2),
	(2, 17, 1),
	(2, 18, 2),
	(3, 17, 1),
	(3, 18, 2),
	(4, 17, 1),
	(4, 18, 2),
	(5, 17, 1),
	(5, 18, 2),
	(8, 17, 1),
	(8, 18, 2),
	(9, 17, 1),
	(9, 18, 2);
/*!40000 ALTER TABLE `practicum_instruction` ENABLE KEYS */;

-- Dumping structure for table ta-itenas-lab-april-26.practicum_item
CREATE TABLE IF NOT EXISTS `practicum_item` (
  `practicum_id` bigint(20) unsigned NOT NULL,
  `master_item_id` bigint(20) unsigned NOT NULL,
  `quantity` int(11) NOT NULL,
  `required` tinyint(1) NOT NULL DEFAULT 0,
  `specifications` text COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`practicum_id`,`master_item_id`),
  KEY `practicum_item_master_item_id_foreign` (`master_item_id`),
  CONSTRAINT `practicum_item_master_item_id_foreign` FOREIGN KEY (`master_item_id`) REFERENCES `master_items` (`id`) ON DELETE CASCADE,
  CONSTRAINT `practicum_item_practicum_id_foreign` FOREIGN KEY (`practicum_id`) REFERENCES `practicums` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table ta-itenas-lab-april-26.practicum_item: ~119 rows (approximately)
DELETE FROM `practicum_item`;
/*!40000 ALTER TABLE `practicum_item` DISABLE KEYS */;
INSERT INTO `practicum_item` (`practicum_id`, `master_item_id`, `quantity`, `required`, `specifications`) VALUES
	(1, 1, 1, 1, 'Arus hingga 1000 A AC/DC, tegangan hingga 600 V, fitur True RMS'),
	(1, 2, 1, 1, 'Tegangan AC/DC hingga 1000 V, arus hingga 10 A, resistansi hingga MÎ©, auto range'),
	(1, 3, 1, 1, 'Deteksi tegangan 100â€“500 V AC'),
	(1, 4, 1, 1, 'Bahan baja, isolasi hingga 1000 V'),
	(1, 5, 1, 1, 'Panjang 6â€“8 inci, bahan baja, fungsi '),
	(1, 6, 1, 1, 'Untuk kabel 1.5â€“10 mmÂ², bahan baja '),
	(1, 7, 1, 0, 'Tegangan AC/DC hingga 1000 V, arus hingga 10 A, resistansi hingga MÎ©, auto range '),
	(1, 8, 1, 0, 'Arus hingga 1000 A '),
	(1, 9, 1, 0, 'Kapasitas 0.5â€“6 mmÂ² '),
	(1, 10, 1, 0, 'Bahan baja, panjang Â±6 inci '),
	(1, 11, 1, 0, 'Pengukuran daya hingga kW '),
	(1, 12, 1, 0, 'Analisis harmonik, faktor daya, dan kualitas daya listrik'),
	(1, 13, 1, 0, 'Tegangan uji hingga 5 kV, resistansi isolasi hingga GÎ©'),
	(1, 14, 1, 0, 'Tongkat isolasi untuk tegangan hingga â‰¥20 kV'),
	(1, 15, 1, 0, 'Pengukuran tegangan AC/DC hingga 1000 V, arus hingga 10 A, resistansi hingga MÎ©, display jarum analog (skala)'),
	(1, 16, 1, 0, 'Alat uji instalasi listrik multifungsi (tegangan, resistansi isolasi, grounding, impedansi loop), standar IEC 61557, display digital'),
	(1, 17, 1, 0, 'Panjang 6â€“8 inci, ujung runcing panjang, bahan baja'),
	(2, 1, 1, 1, 'Arus hingga 1000 A AC/DC, tegangan hingga 600 V, fitur True RMS'),
	(2, 2, 1, 1, 'Tegangan AC/DC hingga 1000 V, arus hingga 10 A, resistansi hingga MÎ©, auto range'),
	(2, 3, 1, 0, 'Deteksi tegangan 100â€“500 V AC'),
	(2, 4, 1, 0, 'Bahan baja, isolasi hingga 1000 V'),
	(2, 5, 1, 0, 'Panjang 6â€“8 inci, bahan baja, fungsi '),
	(2, 6, 1, 0, 'Untuk kabel 1.5â€“10 mmÂ², bahan baja '),
	(2, 7, 1, 1, 'Tegangan AC/DC hingga 1000 V, arus hingga 10 A, resistansi hingga MÎ©, auto range '),
	(2, 8, 1, 0, 'Arus hingga 1000 A '),
	(2, 9, 1, 0, 'Kapasitas 0.5â€“6 mmÂ² '),
	(2, 10, 1, 0, 'Bahan baja, panjang Â±6 inci '),
	(2, 11, 1, 0, 'Pengukuran daya hingga kW '),
	(2, 12, 1, 0, 'Analisis harmonik, faktor daya, dan kualitas daya listrik'),
	(2, 13, 1, 0, 'Tegangan uji hingga 5 kV, resistansi isolasi hingga GÎ©'),
	(2, 14, 1, 0, 'Tongkat isolasi untuk tegangan hingga â‰¥20 kV'),
	(2, 15, 1, 0, 'Pengukuran tegangan AC/DC hingga 1000 V, arus hingga 10 A, resistansi hingga MÎ©, display jarum analog (skala)'),
	(2, 16, 1, 0, 'Alat uji instalasi listrik multifungsi (tegangan, resistansi isolasi, grounding, impedansi loop), standar IEC 61557, display digital'),
	(2, 17, 1, 0, 'Panjang 6â€“8 inci, ujung runcing panjang, bahan baja'),
	(3, 1, 1, 1, 'Arus hingga 1000 A AC/DC, tegangan hingga 600 V, fitur True RMS'),
	(3, 2, 1, 1, 'Tegangan AC/DC hingga 1000 V, arus hingga 10 A, resistansi hingga MÎ©, auto range'),
	(3, 3, 1, 0, 'Deteksi tegangan 100â€“500 V AC'),
	(3, 4, 1, 0, 'Bahan baja, isolasi hingga 1000 V'),
	(3, 5, 1, 0, 'Panjang 6â€“8 inci, bahan baja, fungsi '),
	(3, 6, 1, 0, 'Untuk kabel 1.5â€“10 mmÂ², bahan baja '),
	(3, 7, 1, 0, 'Tegangan AC/DC hingga 1000 V, arus hingga 10 A, resistansi hingga MÎ©, auto range '),
	(3, 8, 1, 1, 'Arus hingga 1000 A '),
	(3, 9, 1, 0, 'Kapasitas 0.5â€“6 mmÂ² '),
	(3, 10, 1, 0, 'Bahan baja, panjang Â±6 inci '),
	(3, 11, 1, 0, 'Pengukuran daya hingga kW '),
	(3, 12, 1, 0, 'Analisis harmonik, faktor daya, dan kualitas daya listrik'),
	(3, 13, 1, 0, 'Tegangan uji hingga 5 kV, resistansi isolasi hingga GÎ©'),
	(3, 14, 1, 0, 'Tongkat isolasi untuk tegangan hingga â‰¥20 kV'),
	(3, 15, 1, 0, 'Pengukuran tegangan AC/DC hingga 1000 V, arus hingga 10 A, resistansi hingga MÎ©, display jarum analog (skala)'),
	(3, 16, 1, 0, 'Alat uji instalasi listrik multifungsi (tegangan, resistansi isolasi, grounding, impedansi loop), standar IEC 61557, display digital'),
	(3, 17, 1, 0, 'Panjang 6â€“8 inci, ujung runcing panjang, bahan baja'),
	(4, 1, 1, 1, 'Arus hingga 1000 A AC/DC, tegangan hingga 600 V, fitur True RMS'),
	(4, 2, 1, 1, 'Tegangan AC/DC hingga 1000 V, arus hingga 10 A, resistansi hingga MÎ©, auto range'),
	(4, 3, 1, 0, 'Deteksi tegangan 100â€“500 V AC'),
	(4, 4, 1, 0, 'Bahan baja, isolasi hingga 1000 V'),
	(4, 5, 1, 0, 'Panjang 6â€“8 inci, bahan baja, fungsi '),
	(4, 6, 1, 0, 'Untuk kabel 1.5â€“10 mmÂ², bahan baja '),
	(4, 7, 1, 1, 'Tegangan AC/DC hingga 1000 V, arus hingga 10 A, resistansi hingga MÎ©, auto range '),
	(4, 8, 1, 1, 'Arus hingga 1000 A '),
	(4, 9, 1, 0, 'Kapasitas 0.5â€“6 mmÂ² '),
	(4, 10, 1, 0, 'Bahan baja, panjang Â±6 inci '),
	(4, 11, 1, 0, 'Pengukuran daya hingga kW '),
	(4, 12, 1, 0, 'Analisis harmonik, faktor daya, dan kualitas daya listrik'),
	(4, 13, 1, 0, 'Tegangan uji hingga 5 kV, resistansi isolasi hingga GÎ©'),
	(4, 14, 1, 0, 'Tongkat isolasi untuk tegangan hingga â‰¥20 kV'),
	(4, 15, 1, 0, 'Pengukuran tegangan AC/DC hingga 1000 V, arus hingga 10 A, resistansi hingga MÎ©, display jarum analog (skala)'),
	(4, 16, 1, 0, 'Alat uji instalasi listrik multifungsi (tegangan, resistansi isolasi, grounding, impedansi loop), standar IEC 61557, display digital'),
	(4, 17, 1, 0, 'Panjang 6â€“8 inci, ujung runcing panjang, bahan baja'),
	(5, 1, 1, 0, 'Arus hingga 1000 A AC/DC, tegangan hingga 600 V, fitur True RMS'),
	(5, 2, 1, 1, 'Tegangan AC/DC hingga 1000 V, arus hingga 10 A, resistansi hingga MÎ©, auto range'),
	(5, 3, 1, 1, 'Deteksi tegangan 100â€“500 V AC'),
	(5, 4, 1, 1, 'Bahan baja, isolasi hingga 1000 V'),
	(5, 5, 1, 0, 'Panjang 6â€“8 inci, bahan baja, fungsi '),
	(5, 6, 1, 1, 'Untuk kabel 1.5â€“10 mmÂ², bahan baja '),
	(5, 7, 1, 0, 'Tegangan AC/DC hingga 1000 V, arus hingga 10 A, resistansi hingga MÎ©, auto range '),
	(5, 8, 1, 0, 'Arus hingga 1000 A '),
	(5, 9, 1, 1, 'Kapasitas 0.5â€“6 mmÂ² '),
	(5, 10, 1, 1, 'Bahan baja, panjang Â±6 inci '),
	(5, 11, 1, 0, 'Pengukuran daya hingga kW '),
	(5, 12, 1, 0, 'Analisis harmonik, faktor daya, dan kualitas daya listrik'),
	(5, 13, 1, 0, 'Tegangan uji hingga 5 kV, resistansi isolasi hingga GÎ©'),
	(5, 14, 1, 0, 'Tongkat isolasi untuk tegangan hingga â‰¥20 kV'),
	(5, 15, 1, 0, 'Pengukuran tegangan AC/DC hingga 1000 V, arus hingga 10 A, resistansi hingga MÎ©, display jarum analog (skala)'),
	(5, 16, 1, 0, 'Alat uji instalasi listrik multifungsi (tegangan, resistansi isolasi, grounding, impedansi loop), standar IEC 61557, display digital'),
	(5, 17, 1, 0, 'Panjang 6â€“8 inci, ujung runcing panjang, bahan baja'),
	(8, 1, 1, 1, 'Arus hingga 1000 A AC/DC, tegangan hingga 600 V, fitur True RMS'),
	(8, 2, 1, 0, 'Tegangan AC/DC hingga 1000 V, arus hingga 10 A, resistansi hingga MÎ©, auto range'),
	(8, 3, 1, 0, 'Deteksi tegangan 100â€“500 V AC'),
	(8, 4, 1, 0, 'Bahan baja, isolasi hingga 1000 V'),
	(8, 5, 1, 0, 'Panjang 6â€“8 inci, bahan baja, fungsi '),
	(8, 6, 1, 0, 'Untuk kabel 1.5â€“10 mmÂ², bahan baja '),
	(8, 7, 1, 1, 'Tegangan AC/DC hingga 1000 V, arus hingga 10 A, resistansi hingga MÎ©, auto range '),
	(8, 8, 1, 1, 'Arus hingga 1000 A '),
	(8, 9, 1, 0, 'Kapasitas 0.5â€“6 mmÂ² '),
	(8, 10, 1, 0, 'Bahan baja, panjang Â±6 inci '),
	(8, 11, 1, 0, 'Pengukuran daya hingga kW '),
	(8, 12, 1, 0, 'Analisis harmonik, faktor daya, dan kualitas daya listrik'),
	(8, 13, 1, 1, 'Tegangan uji hingga 5 kV, resistansi isolasi hingga GÎ©'),
	(8, 14, 1, 1, 'Tongkat isolasi untuk tegangan hingga â‰¥20 kV'),
	(8, 15, 1, 0, 'Pengukuran tegangan AC/DC hingga 1000 V, arus hingga 10 A, resistansi hingga MÎ©, display jarum analog (skala)'),
	(8, 16, 1, 0, 'Alat uji instalasi listrik multifungsi (tegangan, resistansi isolasi, grounding, impedansi loop), standar IEC 61557, display digital'),
	(8, 17, 1, 0, 'Panjang 6â€“8 inci, ujung runcing panjang, bahan baja'),
	(9, 1, 1, 1, 'Arus hingga 1000 A AC/DC, tegangan hingga 600 V, fitur True RMS'),
	(9, 2, 1, 1, 'Tegangan AC/DC hingga 1000 V, arus hingga 10 A, resistansi hingga MÎ©, auto range'),
	(9, 3, 1, 0, 'Deteksi tegangan 100â€“500 V AC'),
	(9, 4, 1, 0, 'Bahan baja, isolasi hingga 1000 V'),
	(9, 5, 1, 0, 'Panjang 6â€“8 inci, bahan baja, fungsi '),
	(9, 6, 1, 0, 'Untuk kabel 1.5â€“10 mmÂ², bahan baja '),
	(9, 7, 1, 0, 'Tegangan AC/DC hingga 1000 V, arus hingga 10 A, resistansi hingga MÎ©, auto range '),
	(9, 8, 1, 0, 'Arus hingga 1000 A '),
	(9, 9, 1, 0, 'Kapasitas 0.5â€“6 mmÂ² '),
	(9, 10, 1, 0, 'Bahan baja, panjang Â±6 inci '),
	(9, 11, 1, 1, 'Pengukuran daya hingga kW '),
	(9, 12, 1, 1, 'Analisis harmonik, faktor daya, dan kualitas daya listrik'),
	(9, 13, 1, 0, 'Tegangan uji hingga 5 kV, resistansi isolasi hingga GÎ©'),
	(9, 14, 1, 0, 'Tongkat isolasi untuk tegangan hingga â‰¥20 kV'),
	(9, 15, 1, 0, 'Pengukuran tegangan AC/DC hingga 1000 V, arus hingga 10 A, resistansi hingga MÎ©, display jarum analog (skala)'),
	(9, 16, 1, 0, 'Alat uji instalasi listrik multifungsi (tegangan, resistansi isolasi, grounding, impedansi loop), standar IEC 61557, display digital'),
	(9, 17, 1, 0, 'Panjang 6â€“8 inci, ujung runcing panjang, bahan baja');
/*!40000 ALTER TABLE `practicum_item` ENABLE KEYS */;

-- Dumping structure for table ta-itenas-lab-april-26.safety_checklist_items
CREATE TABLE IF NOT EXISTS `safety_checklist_items` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `order` int(11) NOT NULL DEFAULT 0,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table ta-itenas-lab-april-26.safety_checklist_items: ~5 rows (approximately)
DELETE FROM `safety_checklist_items`;
/*!40000 ALTER TABLE `safety_checklist_items` DISABLE KEYS */;
INSERT INTO `safety_checklist_items` (`id`, `name`, `order`, `is_active`, `created_at`, `updated_at`) VALUES
	(1, 'WEARPACK', 1, 1, '2026-04-20 11:03:46', '2026-04-20 11:03:46'),
	(2, 'SAFETY SHOES', 2, 1, '2026-04-20 11:03:46', '2026-04-20 11:03:46'),
	(3, 'SARUNG TANGAN ISOLASI', 3, 1, '2026-04-20 11:03:46', '2026-04-20 11:03:46'),
	(4, 'KACAMATA PELINDUNG', 4, 1, '2026-04-20 11:03:46', '2026-04-20 11:03:46'),
	(5, 'HELM SAFETY', 5, 1, '2026-04-20 11:03:46', '2026-04-20 11:03:46');
/*!40000 ALTER TABLE `safety_checklist_items` ENABLE KEYS */;

-- Dumping structure for table ta-itenas-lab-april-26.sessions
CREATE TABLE IF NOT EXISTS `sessions` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` bigint(20) unsigned DEFAULT NULL,
  `ip_address` varchar(45) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user_agent` text COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `last_activity` int(11) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `sessions_user_id_index` (`user_id`),
  KEY `sessions_last_activity_index` (`last_activity`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table ta-itenas-lab-april-26.sessions: ~5 rows (approximately)
DELETE FROM `sessions`;
/*!40000 ALTER TABLE `sessions` DISABLE KEYS */;
INSERT INTO `sessions` (`id`, `user_id`, `ip_address`, `user_agent`, `payload`, `last_activity`) VALUES
	('4UwpzhvUhrRKSusCCGrrYudSOo04uozgLovFDsRb', NULL, '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36', 'ZXlKcGRpSTZJbmRCYkdoMFoyUkRiRXBSVld4eFkyWnhNMnBQWlhjOVBTSXNJblpoYkhWbElqb2lWaTk0YjNsRVNHMU9OM2RYVURGVk9HeHpVMDUyVEcxS2FGSTFia3RPY1hwdWFWSmFVMlZsWW1GbGJUWTJSMEowVmpVd2VtaFdkVXhoTURGaFNYVkNWVm8yWlc1d1NUZFFTRTgzY25oT09EaGFlbUUyVEZwMWNtdERNR294TjBOWlkxazNhMmhNU0dacGNIUkhjeTlLV1U4MmIyRnFOV2w1UmxGdGEwODFaMEpvVmpGRFZIY3pjSFZPYVhWS1pEUk9hbVpZUWs1M1JEaDJRMHgxY0U1c1IwcHFXbkJCT0VkNWNUQjVPR1ZzVFdSWmQwTXJRWFJaVDJ4S09YTklVVlJSWmxSSE4yMUpTbVZzT0daVUwwMTFNMUJYWmtJeloyZDZhSGRXZWtWdVdFVnZNVzgxT0dOYVowOVJORWR3UlZaNFEwTm9LMUpVWjFrNFlrZDRjVUU0YTBONWFFWXJabVpwWkdSbVNqWnVhVEpVUVZaRU0yYzlQU0lzSW0xaFl5STZJak5pTkdZNVpUazROekF3TkRCalkyUTBPVEpoWVRZd1l6RXhOalE0TXpSaE56SXpZMlF6TkdFNU9XTTRNemt3TTJFMk9Ua3dNR1k0TmpZMFpEVTNNbVFpTENKMFlXY2lPaUlpZlE9PQ==', 1776914744),
	('56TttETmKkS8O8aUuUIs4k27E5pMD5C2eAc95oeG', NULL, '::1', 'Mozilla/5.0 (Linux; Android 6.0; Nexus 5 Build/MRA58N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36', 'ZXlKcGRpSTZJa1pOUTBkclVFOU1NVFI1UWt4UmVEa3pTbmxvUVhjOVBTSXNJblpoYkhWbElqb2lUMFJYTUZoNU5IWjZkVkptYmpnMGFIbG5ZMmxWSzJwWlNVVlVaakJOY3pKdlZIb3ZSbmh4TDB4cVpHbHBPRGxYYkRkR2JrcDBUelpLU1RaMWExazBXa1pQTmtaeldGWXJTWGRwZWtFNVVGcDVWSEpPVVZOcU9VUjVkR2hsVVdkNFRFMW1PRko0UnpKR05qRnhiWEpoZDBGMk5rVlVNR3hCZUVoNmIwSnRVRTlHYjJSWFpuUlBkMlUwZDFvMWRFSkVUa1JuWkV0NE1EZFFka3N2WkUxMWJtZENORlp0YjI5M2RVTTRlbTVtWlhObk0xVjFZMXBvVUhWS2JUTlZLMlpHVGxGNmVtZE9PVVJKZGtWbksyMUtORkJyTlhwa1dtazBSQzg0ZFVORWRqZGxkMnBVWlVoSE0xRldTbUk1TVRoT1VGQXhVMU0yVVZOcFlrUnhZVXBXY1d4RVVUYzNXblZYV1dwclRucFlRVWx1T0hsUmFsRTlQU0lzSW0xaFl5STZJalJrTXpreE1XTXlOakV4WWpZMVltRmtOREprTTJNM09UTXhNemsyTjJSbVlqRTJZVEF4TkRFME1XTXpOekpoTWpOaFpXRXdaR1pqTXpBMU5HUmtPVEFpTENKMFlXY2lPaUlpZlE9PQ==', 1776913565),
	('fan8hjEXk1cHUojS6MLujMl8decoNyXk5v4JjZyE', NULL, '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/117.0.5938.132 Safari/537.36', 'ZXlKcGRpSTZJazV4UjBacVlWRnhTMEpuT0dOcWEyUnhiRWhwY21jOVBTSXNJblpoYkhWbElqb2lTblpQY0daVVJtaDBhMHRhYTB4RE4wVkxibkJrWWprMGRHNXNaVk5hTVZOUlNrUkRWR1JTUTFaR1MxUmpLMGxNUzFOQk9WSXlZbmRJV0RnelNraG5aV2hHVVhCNlEwVjZWazFFVDNBNFZ5dExWMjF1WldrdlUwWkdaMHRzWlhSR2VsVlFPVGRXT0VWTWNFSjVZbXhOUlhoVFdrRk9Xa1V4V2tOV2NETldUbWd6TWtnelJHRjBiVlF2TmxCM1NGSjJURk5XVUdwbFppdFNVMlZzTW1sbFozVXlTbEJoYzNRMFlVeDZMMVYwZGxVclN6QkZUbEU0ZFdwMVIxZE9TbXBxVlhaNU1ISlphVE5ET0hkNWJGWTRTMWhyT1ZjeWJWbHBUWGc1UjI5eU1qZExPRVZ3TmpkaGRFcDVUVk5xVFhGWGVVcE9iSFZGVEhveFVXd3haazF1WTI5bVpXOVViVFJxWlZWc1JsRmhVMlJJZEc0emNsRTlQU0lzSW0xaFl5STZJakV4Tm1Vek9EWmpOREJoTWpWbU5USXhZekV6TlRJeE9UVmxaalV4Tnpaa01XTTVORGcxT0daaFpUQmpZMlV4TkdObVlUSXdaVFV5T0dWaVlXUmpOekFpTENKMFlXY2lPaUlpZlE9PQ==', 1776912732),
	('fPOECrOVkPc1DSu4z18yVf9YboggJlNFLkZjwU0m', NULL, '::1', 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) GSA/416.4.894748588 Mobile/15E148 Safari/604.1', 'ZXlKcGRpSTZJbGh5TXpJeVdteGFWVXhQTVRCbVJuQkxWV2d4T1VFOVBTSXNJblpoYkhWbElqb2lXRTVFZERSWlRDOUdWMmd6ZHk5UWJsZExiazVVWWt3emMwdGllWHBzUWxrNGFWZzNURTUzVG5aM2FuSjVTVk5tVUVGRmVFeFlaMUJvZUVkTVRHbDZaemRSVEVKNk1rdENWMEpuWkc1M1FWbDBZa3BCT0RoVWRVcDFWeXRLY1UxRmJUYzBWbXBHYzNsMlJFcGpaMU15Y0ZOYUsyVlFUbkF6VjI5SlVGWkdZa1pIVkhGcWFEWldXR2x1VkVSWlVURlJSVWh5UlVFcmJVWjZPV1Z6WkZGcmNuUnFaVTEyT1VOdFMxSk5abWhqUlVoMU1tUmtNVWxqV1hOdk5Ia3ZaVU5ZUkM5VWJsRkhSVEZtVlhCU1JIUmxWRWhJY2lzcldDdHhaWEpPWm5wV1kwOWtZVVpwWmk5Q1lVUk9abXN5WmxKR2NWa3lOelZMV25WSWRHeHNLMEozYVdaSVJIYzFSbHBxVDBKbVNXUnFkbTF2UWxabVYzYzlQU0lzSW0xaFl5STZJalV6T1dZM1lXWmpZVGhqTjJNek56a3dabU0yT0dFeVltUXpPRFUxWldNMk1XUmpZMkptT1dRMk5UazRZalZoWVdOallUZ3laakU0T0RZd01tSmtZVElpTENKMFlXY2lPaUlpZlE9PQ==', 1776912270),
	('rjwJPKMzV4g4jDSne8FeW0f3l50r87DMOoQqQgB2', NULL, '::1', 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) GSA/416.4.894748588 Mobile/15E148 Safari/604.1', 'ZXlKcGRpSTZJaTh4ZEVRdmJuaGFaV1pEZEZGUlYybFNTRkZyWWtFOVBTSXNJblpoYkhWbElqb2lhMWhrYTNWcWJIcEJZMDV0ZVN0a2RVeFVjazkxVEhSRFFXRlpiMjQ0TUhBcmNGaE1kRVZoVTB4NGRtdGxWSFp0UzNKWlRXTlZjbWxNVWtodVJEZHVaMHRSVTFaTVdWSTJTWFZRUm5ZcmVFOWFUM05EWWpoMmJERTVLM2xtYTFJeFVqWkVRMFZXUWxjMFQzUmtNSGR0WVZGV1NsZE9NM0JIUjFoWVZUUlBPVE5WVnpGTFJrMW9VMkpITHpkWE5qRlZOMlJVY0RNelkwUkhTRk5WZWtvMmRtUnBXV3h4WkVReFJWTnNTR1YwVGxKTU5UWnFiR3d3ZW5sM1pFeHlkMHhDYWtveFVYTk1SRWwxYlhoQ1oxaENXVzlYUlVSc1FsQkdURVZKUldoR1VDOXFjV05VY0hBclkwZDRXVzV4Tm5OblIyTTVWalJvTTNKU1NXVTJhVUpNY210RFYzRnVTMGRFUWtGUFJVRXZhMjlQUzNndk1tYzlQU0lzSW0xaFl5STZJbUZqT1dFMllUZGpPVE5tTkRrNVpHTmtPVGMxTUdSa016aGxZVGhqTWpNek56VmlORFE1TldJd1pqQmpaVE13TmpRek1EVmhNR0U0T0dFeE1EY3lNVGdpTENKMFlXY2lPaUlpZlE9PQ==', 1776912374);
/*!40000 ALTER TABLE `sessions` ENABLE KEYS */;

-- Dumping structure for table ta-itenas-lab-april-26.users
CREATE TABLE IF NOT EXISTS `users` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `remember_token` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_email_unique` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table ta-itenas-lab-april-26.users: ~2 rows (approximately)
DELETE FROM `users`;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` (`id`, `name`, `email`, `email_verified_at`, `password`, `remember_token`, `created_at`, `updated_at`) VALUES
	(1, 'Admin', 'admin@example.com', '2025-10-14 15:06:02', '$2y$12$BFSMqxurGRXgy9Ob.Mo2leZwwrXGJBCVSy5lzKuT69KWrJvGfULHe', '1qoUg8Kfo0', '2025-10-14 15:06:03', '2025-10-14 15:06:03'),
	(2, 'arap', 'babacokis@gmail.com', NULL, '$2y$12$MxFLSqXQs/XTXsXAr69QU.C0tudAF5qSxTJME.nSmlYNV5926pJbC', NULL, '2025-10-15 21:41:09', '2025-10-15 21:41:09');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;

/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
