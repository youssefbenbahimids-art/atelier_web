-- =====================================================
-- AtelierWeb Database Initialization
-- =====================================================

CREATE DATABASE IF NOT EXISTS atelier_web_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE atelier_web_db;

-- -----------------------------------------------------
-- Table: users (admin + normal users)
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'user') NOT NULL DEFAULT 'user',
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- -----------------------------------------------------
-- Table: workshops
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS workshops (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    date_atelier DATE NOT NULL,
    duration VARCHAR(50) NOT NULL,
    max_places INT NOT NULL,
    reserved INT DEFAULT 0,
    description TEXT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- -----------------------------------------------------
-- Table: registrations
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS registrations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    workshop_id INT NOT NULL,
    level ENUM('Beginner', 'Intermediate', 'Advanced') NOT NULL DEFAULT 'Beginner',
    mode ENUM('In-person', 'Online') NOT NULL DEFAULT 'In-person',
    comment TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (workshop_id) REFERENCES workshops(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- -----------------------------------------------------
-- Seed: Default users (passwords hashed)
-- -----------------------------------------------------
-- Admin: admin@atelier.com / admin123
-- User:  user@atelier.com   / user123
INSERT INTO users (email, password, role, first_name, last_name) VALUES
('admin@atelier.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin', 'Admin', 'Atelier'),
('user@atelier.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user', 'John', 'Doe');

-- -----------------------------------------------------
-- Seed: Workshops
-- -----------------------------------------------------
INSERT INTO workshops (title, date_atelier, duration, max_places, reserved, description) VALUES
('HTML & CSS Fundamentals', '2026-06-10', '3 hours', 20, 0, 'Learn the building blocks of the web: HTML5 structure and CSS3 styling. Perfect for beginners!'),
('JavaScript Essentials', '2026-06-17', '4 hours', 15, 0, 'Master JavaScript from basics to DOM manipulation. Build interactive web pages.'),
('PHP & MySQL', '2026-06-24', '5 hours', 12, 0, 'Backend development with PHP and database management with MySQL.'),
('Bootstrap 5 Framework', '2026-07-01', '3 hours', 18, 0, 'Build responsive, mobile-first websites quickly with Bootstrap 5 components.');
