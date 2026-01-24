-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Jan 24, 2026 at 01:10 PM
-- Server version: 8.0.30
-- PHP Version: 8.3.8

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `db_auth`
--

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `name` varchar(255) NOT NULL COMMENT 'Nama User',
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `status` tinyint(1) NOT NULL DEFAULT '1' COMMENT 'true: Aktif, false: Nonaktif',
  `created_at` datetime DEFAULT NULL COMMENT 'Waktu dibuat'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `status`, `created_at`) VALUES
('3831adae-5130-4a99-8f5d-dc10c6130a52', 'Dayat Hidayat', 'dayat@gmail.com', '$2b$10$x0o1bglw.kY.fXVqEHoL2.lGMx7gn4KZ5cxONquvSN//6SYt7rmcO', 1, NULL),
('6c04a267-dd75-422e-8dd7-381b1d4b5b65', 'Siti Rahmawati', 'siti@kemenkes.go.id', '$2b$10$yBUUPyLHWepX1Dut6prHluzrx/LhtSxOL1jrdD9mgJSGF2PKBCzoS', 1, NULL),
('d9955230-f85a-11f0-9a93-e86a64aff9cb', 'ADMIN', 'admin@gmail.com', '$2a$10$dJE.koPCTzcIb5f0nxcf9.mrycnUjZ4lKOk6F3GYKGjKbOk4i2w7u', 1, '2026-01-28 19:54:51');

-- --------------------------------------------------------

--
-- Table structure for table `users_role`
--

CREATE TABLE `users_role` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `user_id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `role` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `users_role`
--

INSERT INTO `users_role` (`id`, `user_id`, `role`) VALUES
('1d59ee47-f881-11f0-ac38-e86a64aff9cb', '6c04a267-dd75-422e-8dd7-381b1d4b5b65', 'PEMBELI'),
('ef826d43-f85a-11f0-9a93-e86a64aff9cb', 'd9955230-f85a-11f0-9a93-e86a64aff9cb', 'ADMIN'),
('fa3bc990-f8c7-11f0-ac38-e86a64aff9cb', '3831adae-5130-4a99-8f5d-dc10c6130a52', 'PEMBELI');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`),
  ADD UNIQUE KEY `email_2` (`email`);

--
-- Indexes for table `users_role`
--
ALTER TABLE `users_role`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Constraints for dumped tables
--

--
-- Constraints for table `users_role`
--
ALTER TABLE `users_role`
  ADD CONSTRAINT `users_role_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
