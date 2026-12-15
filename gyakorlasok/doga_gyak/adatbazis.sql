SET NAMES utf8mb4;

DROP DATABASE IF EXISTS cafe_db;
CREATE DATABASE cafe_db CHARACTER SET utf8mb4 COLLATE utf8mb4_hungarian_ci;
USE cafe_db;

CREATE TABLE user (
    uid INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    email VARCHAR(80) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    address VARCHAR(80) NOT NULL
);

CREATE TABLE items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(40) NOT NULL UNIQUE,
    description VARCHAR(120) NOT NULL,
    price INT NOT NULL,
    stock INT NOT NULL,
    image_url VARCHAR(200)
);

DELIMITER $$

CREATE TRIGGER Insert_User BEFORE INSERT ON user
FOR EACH ROW
BEGIN
    SET NEW.password = SHA2(NEW.password, 256);
END$$

CREATE FUNCTION Login_User(_email VARCHAR(80), _password VARCHAR(255))
RETURNS INT
READS SQL DATA
BEGIN
    DECLARE _uid INT DEFAULT -1;
    SELECT uid INTO _uid FROM user WHERE email = _email AND password = SHA2(_password, 256);
    RETURN _uid;
END$$

DELIMITER ;

INSERT INTO user (name, address, email, password) VALUES
('Kávés Károly', '1052 Budapest, Espresso tér 4.', 'kaves.karoly@cafe.hu', 'Latte2026'),
('Pékné Panna', '6720 Szeged, Kifli utca 8.', 'pekne.panna@cafe.hu', 'Latte2026');

INSERT INTO items (name, description, price, stock, image_url) VALUES
('Dupla Espresso', '100% arabica pörkölésű intenzív dupla eszpresszó.', 890.00, 50, 'https://example.com'),
('Cappuccino', 'Krémes tejhabbal készült klasszikus olasz kávé.', 1190.00, 40, 'https://example.com'),
('Sós karamellás Latte', 'Hosszú tejeskávé házi sós karamell öntettel.', 1490.00, 25, 'https://example.com'),
('Vajas Croissant', 'Frissen sült, ropogós francia leveles tészta.', 790.00, 18, 'https://example.com'),
('Pisztáciás Csiga', 'Kelt tésztás péksütemény gazdag pisztáciakrémmel.', 1150.00, 12, 'https://example.com'),
('New York Sajttorta', 'Krémes vaníliás sajttorta erdei gyümölcsös öntettel.', 1690.00, 8, 'https://example.com'),
('Matcha Latte', 'Prémium japán zöld tea por gőzölt tejjel.', 1590.00, 15, 'https://example.com'),
('Avokádós Pirítós', 'Kovászos kenyér friss avokádókrémmel és buggyantott tojással.', 2490.00, 6, 'https://example.com'),
('Forró Csokoládé', 'Belga étcsokoládéból készült sűrű téli ital tejszínhabbal.', 1390.00, 0, 'https://example.com'),
('Málnás Brownie', 'Gluténmentes belga csokoládés sütemény friss málnával.', 1350.00, 14, 'https://example.com');
