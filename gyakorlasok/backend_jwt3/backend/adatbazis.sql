-- Adatbázis létrehozása (ha még nem létezik)
CREATE DATABASE IF NOT EXISTS mozimusor_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_hungarian_ci;

USE mozimusor_db;

-- Tábla törlése, ha már létezik (újrafuttathatóság érdekében)
DROP TABLE IF EXISTS filmek;

-- Filmek tábla létrehozása
CREATE TABLE filmek (
  id INT AUTO_INCREMENT PRIMARY KEY,
  cim VARCHAR(255) NOT NULL,
  rendezo VARCHAR(255) NOT NULL,
  megjelenesEve INT NOT NULL,
  jegyAr INT NOT NULL,
  szabadHelyek INT NOT NULL,
  poszter VARCHAR(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

-- Kezdeti tesztadatok beszúrása
INSERT INTO filmek (cim, rendezo, megjelenesEve, jegyAr, szabadHelyek, poszter) VALUES
  ('A tanú', 'Bacsó Péter', 1969, 2200, 45, './posters/a-tanu.jpg'),
  ('Macskafogó', 'Ternovszky Béla', 1986, 2500, 30, './posters/macskafogo.jpg'),
  ('Indul a bakterház', 'Mihályfy Sándor', 1979, 2000, 50, './posters/indul-a-bakterhaz.jpg'),
  ('Kontroll', 'Antal Nimród', 2003, 2800, 60, './posters/kontroll.jpg'),
  ('Szaffi', 'Dargay Attila', 1984, 2400, 25, './posters/szaffi.jpg'),
  ('Vuk', 'Dargay Attila', 1981, 2400, 40, './posters/vuk.jpg'),
  ('Csinibaba', 'Tímár Péter', 1997, 2600, 35, './posters/csinibaba.jpg'),
  ('Üvegtigris', 'Rudolf Péter', 2001, 2700, 55, './posters/uvegtigris.jpg'),
  ('Saul fia', 'Nemes Jeles László', 2015, 3000, 20, './posters/saul-fia.jpg'),
  ('Testről és lélekről', 'Enyedi Ildikó', 2017, 2900, 15, './posters/testrol-es-lelekrol.jpg');

-- =====================================================
-- Felhasználók (JWT bejelentkezéshez)
-- =====================================================

DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'user') DEFAULT 'user',
  avatar VARCHAR(255) DEFAULT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

-- Jelszókezelő függvények
DROP FUNCTION IF EXISTS jelszo_hash;
DROP FUNCTION IF EXISTS jelszo_ellenorzes;
DROP FUNCTION IF EXISTS login;

DELIMITER $$

-- Jelszó titkosítása: véletlen só + SHA2, tárolt alak: "so:hash"
CREATE FUNCTION jelszo_hash(jelszo VARCHAR(100))
RETURNS VARCHAR(255)
NOT DETERMINISTIC
NO SQL
BEGIN
  DECLARE salt VARCHAR(16);
  SET salt = LEFT(UUID(), 16);
  RETURN CONCAT(salt, ':', SHA2(CONCAT(salt, jelszo), 256));
END$$

-- Beírt jelszó összevetése a tárolt "so:hash" értékkel
CREATE FUNCTION jelszo_ellenorzes(jelszo VARCHAR(100), hashed_jelszo VARCHAR(255))
RETURNS BOOLEAN
DETERMINISTIC
NO SQL
BEGIN
  DECLARE salt VARCHAR(16);
  DECLARE eredeti_hash VARCHAR(64);
  SET salt = SUBSTRING_INDEX(hashed_jelszo, ':', 1);
  SET eredeti_hash = SUBSTRING_INDEX(hashed_jelszo, ':', -1);
  RETURN SHA2(CONCAT(salt, jelszo), 256) = eredeti_hash;
END$$

-- Bejelentkezés: siker esetén a felhasználó id-je, különben -1
CREATE FUNCTION login(e_mail VARCHAR(100), jelszo VARCHAR(100))
RETURNS INT
READS SQL DATA
BEGIN
  DECLARE user_id INT DEFAULT -1;
  SELECT id INTO user_id FROM users
    WHERE email = e_mail AND jelszo_ellenorzes(jelszo, password) = 1
    LIMIT 1;
  RETURN user_id;
END$$

DELIMITER ;

-- Teszt felhasználók (mindkettő jelszava: jelszo)
INSERT INTO users (name, email, password, role) VALUES
  ('Admin', 'admin@mozi.hu', jelszo_hash('jelszo'), 'admin'),
  ('Teszt Elek', 'teszt@mozi.hu', jelszo_hash('jelszo'), 'user');
