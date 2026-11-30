CREATE DATABASE IF NOT EXISTS laptop_inventory_db CHARACTER SET utf8mb4;
USE laptop_inventory_db;
CREATE TABLE IF NOT EXISTS Products (
 ProductID INT PRIMARY KEY AUTO_INCREMENT,
 ProductName VARCHAR(100) NOT NULL,
 Brand VARCHAR(50) NOT NULL,
 Category VARCHAR(50) NOT NULL,
 Price DECIMAL(10,2) NOT NULL CHECK (Price > 0),
 Quantity INT NOT NULL CHECK (Quantity >= 0),
 Ram VARCHAR(50), Storage VARCHAR(100), Processor VARCHAR(100), Description VARCHAR(500)
);
-- Sample inventory prices and quantities, not live market data. Run once to seed.
INSERT INTO Products (ProductName,Brand,Category,Price,Quantity)
SELECT seed.* FROM (
SELECT 'HP Pavilion 15' AS ProductName, 'HP' AS Brand, 'Student' AS Category, 55000 AS Price, 10 AS Quantity
UNION ALL
SELECT 'HP Victus 15', 'HP', 'Gaming', 78000, 8
UNION ALL
SELECT 'HP Envy x360', 'HP', 'Premium', 95000, 6
UNION ALL
SELECT 'Dell Inspiron 15', 'Dell', 'Student', 52000, 16
UNION ALL
SELECT 'Dell XPS 13', 'Dell', 'Premium', 130000, 5
UNION ALL
SELECT 'Dell Alienware', 'Dell', 'Gaming', 185000, 4
UNION ALL
SELECT 'Lenovo IdeaPad Slim 3', 'Lenovo', 'Student', 42000, 22
UNION ALL
SELECT 'Lenovo ThinkPad E14', 'Lenovo', 'Business', 69000, 12
UNION ALL
SELECT 'Lenovo Legion 5', 'Lenovo', 'Gaming', 115000, 9
UNION ALL
SELECT 'Lenovo Yoga Slim 7', 'Lenovo', 'Premium', 88000, 7
UNION ALL
SELECT 'ASUS VivoBook 15', 'ASUS', 'Student', 48000, 20
UNION ALL
SELECT 'ASUS ZenBook 14', 'ASUS', 'Premium', 99000, 8
UNION ALL
SELECT 'ASUS ROG Strix G16', 'ASUS', 'Gaming', 145000, 5
UNION ALL
SELECT 'ASUS TUF Gaming A15', 'ASUS', 'Gaming', 82000, 14
UNION ALL
SELECT 'Acer Aspire 5', 'Acer', 'Student', 45000, 18
UNION ALL
SELECT 'Acer Nitro V 15', 'Acer', 'Gaming', 76000, 11
UNION ALL
SELECT 'Acer Swift Go 14', 'Acer', 'Premium', 85000, 8
UNION ALL
SELECT 'Apple MacBook Air', 'Apple', 'Premium', 105000, 10
UNION ALL
SELECT 'Apple MacBook Pro', 'Apple', 'Professional', 175000, 4
UNION ALL
SELECT 'MSI Katana 15', 'MSI', 'Gaming', 90000, 7
) seed WHERE NOT EXISTS (SELECT 1 FROM Products p WHERE p.ProductName = seed.ProductName);
