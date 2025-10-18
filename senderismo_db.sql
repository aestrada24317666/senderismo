-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 09-10-2025 a las 03:25:12
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `senderismo_db`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `reservas`
--

CREATE TABLE `reservas` (
  `id_reserva` int(11) NOT NULL,
  `id_tour` int(11) NOT NULL,
  `nombre_tour` varchar(255) NOT NULL,
  `cantidad` int(11) NOT NULL,
  `precio_total` decimal(10,2) NOT NULL,
  `fecha_tour` date NOT NULL,
  `fecha_creacion` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `reservas`
--

INSERT INTO `reservas` (`id_reserva`, `id_tour`, `nombre_tour`, `cantidad`, `precio_total`, `fecha_tour`, `fecha_creacion`) VALUES
(1, 1, 'Pico Naiguatá', 1, 50.00, '2025-10-20', '2025-10-06 15:56:34'),
(2, 1, 'Pico Naiguatá', 3, 150.00, '2025-10-20', '2025-10-06 15:57:58'),
(3, 2, 'Sendero de la Julia', 2, 60.00, '2025-10-05', '2025-10-06 15:57:58'),
(4, 3, 'Cascada de La Llovizna', 2, 120.00, '2025-10-22', '2025-10-06 15:57:58'),
(5, 1, 'Pico Naiguatá', 2, 100.00, '2025-11-15', '2025-10-06 15:57:58'),
(6, 2, 'Sendero de la Julia', 1, 30.00, '2025-10-25', '2025-10-06 15:57:58'),
(7, 3, 'Cascada de La Llovizna', 3, 180.00, '2025-11-12', '2025-10-06 15:57:58'),
(8, 1, 'Pico Naiguatá', 1, 50.00, '2025-12-05', '2025-10-06 15:57:58'),
(9, 2, 'Sendero de la Julia', 3, 90.00, '2025-11-08', '2025-10-06 15:57:58');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `reservas`
--
ALTER TABLE `reservas`
  ADD PRIMARY KEY (`id_reserva`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `reservas`
--
ALTER TABLE `reservas`
  MODIFY `id_reserva` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
