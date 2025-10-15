-- -- =========================================================
-- -- 📦 DATABASE: chatdb  (Dành cho MariaDB)
-- -- Phiên bản tương thích: MariaDB 10.3 trở lên
-- -- Mục đích: Hệ thống AI Chatbot bán hàng AT Shop Vietnam
-- -- =========================================================

-- CREATE DATABASE IF NOT EXISTS chatdb
--   CHARACTER SET utf8mb4
--   COLLATE utf8mb4_unicode_ci;

-- USE chatdb;

-- -- =========================================================
-- -- 🧾 BẢNG LƯU ĐƠN HÀNG
-- -- =========================================================
-- CREATE TABLE IF NOT EXISTS orders (
--     id INT AUTO_INCREMENT PRIMARY KEY,
--     order_id VARCHAR(50) UNIQUE,
--     customer_name VARCHAR(100),
--     phone VARCHAR(20),
--     email VARCHAR(100),
--     address VARCHAR(255),
--     product VARCHAR(255),
--     quantity INT DEFAULT 1,
--     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
-- ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -- =========================================================
-- -- 🧍‍♂️ BẢNG KHÁCH HÀNG TIỀM NĂNG
-- -- =========================================================
-- CREATE TABLE IF NOT EXISTS potential_customers (
--     id INT AUTO_INCREMENT PRIMARY KEY,
--     name VARCHAR(100),
--     phone VARCHAR(20) UNIQUE,
--     email VARCHAR(100),
--     address VARCHAR(255),
--     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
-- ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -- =========================================================
-- -- 💬 BẢNG LỊCH SỬ TIN NHẮN
-- -- =========================================================
-- CREATE TABLE IF NOT EXISTS messages (
--     id INT AUTO_INCREMENT PRIMARY KEY,
--     sender VARCHAR(20),
--     content TEXT,
--     customer_type VARCHAR(50),
--     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
-- ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -- =========================================================
-- -- 📅 BẢNG LỊCH TƯ VẤN KHÁCH HÀNG
-- -- =========================================================
-- CREATE TABLE IF NOT EXISTS consultations (
--     id INT AUTO_INCREMENT PRIMARY KEY,
--     name VARCHAR(100),
--     email VARCHAR(100),
--     phone VARCHAR(20),
--     consultation_time VARCHAR(100),
--     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
-- ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -- =========================================================
-- -- ✅ KIỂM TRA
-- -- =========================================================
-- SHOW TABLES;
