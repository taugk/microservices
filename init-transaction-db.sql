-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Jan 24, 2026 at 03:39 PM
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
-- Database: `db_transaction`
--
CREATE DATABASE IF NOT EXISTS `db_transaction` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE `db_transaction`;

-- --------------------------------------------------------

--
-- Table structure for table `keranjang`
--

CREATE TABLE `keranjang` (
  `id` char(36) NOT NULL,
  `transaksi_id` char(36) DEFAULT NULL,
  `produk_id` char(36) DEFAULT NULL,
  `harga` decimal(15,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `keranjang`
--

INSERT INTO `keranjang` (`id`, `transaksi_id`, `produk_id`, `harga`) VALUES
('05a394b5-e40e-436a-a2fe-d79d467a41ed', '26c2ec22-aa3c-42f8-981e-f278867268dd', '8700daeb-486c-4c24-96fc-7cb1de4579a2', '900000.00'),
('0d2a4758-723c-468c-95fb-bf0c0bbeffb6', '26c2ec22-aa3c-42f8-981e-f278867268dd', '8700daeb-486c-4c24-96fc-7cb1de4579a2', '900000.00'),
('75f35182-64a9-433e-a46a-d41c61ca42a1', '808529fb-8dfa-4929-9eb0-57162f2058cb', 'c3d7e9a3-2b5c-6f9a-0e8d-3c4d5e6f7a03', '2000000.00'),
('8aef2118-1cfa-4a6e-a397-e6a958d78303', '808529fb-8dfa-4929-9eb0-57162f2058cb', '8700daeb-486c-4c24-96fc-7cb1de4579a2', '900000.00'),
('95ec349e-1604-4cd4-a292-3dec90c63218', '808529fb-8dfa-4929-9eb0-57162f2058cb', 'a1f5b7e1-9b3a-4d7e-8c6d-1a2b3c4d5e01', '450000.00'),
('99ce0931-8336-4c08-b540-b08be1804b8a', '26c2ec22-aa3c-42f8-981e-f278867268dd', '8700daeb-486c-4c24-96fc-7cb1de4579a2', '900000.00');

-- --------------------------------------------------------

--
-- Table structure for table `transaksi`
--

CREATE TABLE `transaksi` (
  `id` char(36) NOT NULL,
  `PEMBELI_id` char(36) DEFAULT NULL,
  `kode_billing` varchar(100) NOT NULL,
  `total_harga` decimal(15,2) NOT NULL DEFAULT '0.00',
  `status` enum('BELUM_DIBAYAR','SUDAH_DIBAYAR') NOT NULL DEFAULT 'BELUM_DIBAYAR',
  `expired_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `transaksi`
--

INSERT INTO `transaksi` (`id`, `PEMBELI_id`, `kode_billing`, `total_harga`, `status`, `expired_at`, `created_at`) VALUES
('26c2ec22-aa3c-42f8-981e-f278867268dd', '6c04a267-dd75-422e-8dd7-381b1d4b5b65', 'BILL-26FB5908', '2700000.00', 'SUDAH_DIBAYAR', '2026-01-25 10:53:02', '2026-01-24 10:53:01'),
('808529fb-8dfa-4929-9eb0-57162f2058cb', '6c04a267-dd75-422e-8dd7-381b1d4b5b65', 'BILL-1F5F3A0B', '3350000.00', 'BELUM_DIBAYAR', '2026-01-25 12:54:39', '2026-01-24 12:54:39');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `keranjang`
--
ALTER TABLE `keranjang`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_keranjang_transaksi` (`transaksi_id`);

--
-- Indexes for table `transaksi`
--
ALTER TABLE `transaksi`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `kode_billing` (`kode_billing`);

--
-- Constraints for dumped tables
--

--
-- Constraints for table `keranjang`
--
ALTER TABLE `keranjang`
  ADD CONSTRAINT `fk_keranjang_transaksi` FOREIGN KEY (`transaksi_id`) REFERENCES `transaksi` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
