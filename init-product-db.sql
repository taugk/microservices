-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Jan 24, 2026 at 03:36 PM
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
-- Database: `db_master_product`
--

CREATE DATABASE IF NOT EXISTS db_master_product;
USE db_master_product;

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` char(36) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `name` varchar(255) NOT NULL COMMENT 'Nama produk',
  `harga` decimal(15,2) NOT NULL COMMENT 'Harga produk',
  `created_at` datetime NOT NULL COMMENT 'Waktu input'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `name`, `harga`, `created_at`) VALUES
('07b1c3e7-6f9a-0d3e-4c2b-7a8b9c0d1e07', 'API Statistik Penduduk per Kecamatan', '2500000.00', '2026-01-24 01:00:00'),
('18c2d4f8-7a0b-1e4f-5d3c-8b9c0d1e2f08', 'API Data Sosial Ekonomi Penduduk', '3000000.00', '2026-01-24 01:00:00'),
('29d3e5a9-8b1c-2f5a-6e4d-9c0d1e2f3a09', 'API Monitoring Pernikahan Dini', '2200000.00', '2026-01-24 01:00:00'),
('3ae4f6b0-9c2d-3a6b-7f5e-0d1e2f3a4b10', 'API Rekap Penduduk Tahunan', '4000000.00', '2026-01-24 01:00:00'),
('8700daeb-486c-4c24-96fc-7cb1de4579a2', 'Agregat Data Penduduk 10.000 Hit', '900000.00', '2026-01-24 00:43:32'),
('a1f5b7e1-9b3a-4d7e-8c6d-1a2b3c4d5e01', 'API Data Penduduk Basic 5.000 Hit', '450000.00', '2026-01-24 01:00:00'),
('b2c6d8f2-1a4b-5e8f-9d7c-2b3c4d5e6f02', 'API Data Penduduk Standard 10.000 Hit', '900000.00', '2026-01-24 01:00:00'),
('c3d7e9a3-2b5c-6f9a-0e8d-3c4d5e6f7a03', 'API Data Penduduk Pro 25.000 Hit', '2000000.00', '2026-01-24 01:00:00'),
('d4e8f0b4-3c6d-7a0b-1f9e-4d5e6f7a8b04', 'API Data Kependudukan Lengkap Bulanan', '3500000.00', '2026-01-24 01:00:00'),
('e5f9a1c5-4d7e-8b1c-2a0f-5e6f7a8b9c05', 'API Validasi NIK Nasional', '1500000.00', '2026-01-24 01:00:00'),
('f6a0b2d6-5e8f-9c2d-3b1a-6f7a8b9c0d06', 'API Pencocokan KK & NIK', '1800000.00', '2026-01-24 01:00:00');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
