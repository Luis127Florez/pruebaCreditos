-- ============================================
-- Script SQL - Base de datos prueba Créditos
-- Motor: PostgreSQL (Neon)
-- Base de datos: neondb
-- ============================================

-- Crear la base de datos (ejecutar conectado a 'postgres' u otra BD existente)
-- En Neon esto no es necesario si ya tienes la BD creada desde el dashboard
CREATE DATABASE neondb;

-- Conectar a la base de datos
\c neondb;

-- Crear la tabla de créditos
CREATE TABLE IF NOT EXISTS credits (
  id SERIAL PRIMARY KEY,
  cedula VARCHAR(255) NOT NULL,
  nombres VARCHAR(255) NOT NULL,
  apellidos VARCHAR(255) NOT NULL,
  plazo INTEGER,
  "tasaInteres" DECIMAL(10, 2),
  "valorCredito" DECIMAL(10, 2),
  cuota DECIMAL(10, 2),
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Datos de ejemplo (opcional)
-- INSERT INTO credits (cedula, nombres, apellidos, plazo, "tasaInteres", "valorCredito", cuota, "createdAt", "updatedAt")
-- VALUES ('1234567890', 'Luis', 'Florez', 12, 5.00, 10000.00, 875.00, NOW(), NOW());
