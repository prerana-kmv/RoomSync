-- Run this to create the database and table
CREATE DATABASE IF NOT EXISTS roomsync CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE roomsync;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(255),
  email VARCHAR(255) UNIQUE,
  phone VARCHAR(50),
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);