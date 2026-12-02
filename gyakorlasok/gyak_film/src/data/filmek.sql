CREATE DATABASE IF NOT EXISTS filmek;
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_hungarian_ci;

USE filmek;

DROP TABLE IF EXISTS filmek;

CREATE TABLE filmek (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cim VARCHAR(255) NOT NULL,
    rendezo VARCHAR(255) NOT NULL,
    megjelenesEve INT NOT NULL,
    jegyAr INT NOT NULL,
    szabadHelyek INT NOT NULL,
    poszter VARCHAR(255) NOT NULL
)ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

INSERT INTO filmek (cim, rendezo, megjelenesEve, jegyAr, szabadHelyek, poszter) VALUES
('Inception', 'Christopher Nolan', 2010, 1500, 50, 'inception.jpg'),
('The Dark Knight', 'Christopher Nolan', 2008, 1200, 30, 'dark_knight.jpg'),
('Interstellar', 'Christopher Nolan', 2014, 1800, 20, 'interstellar.jpg'),
('Pulp Fiction', 'Quentin Tarantino', 1994, 1000, 40, 'pulp_fiction.jpg'),
('The Matrix', 'Lana Wachowski & Lilly Wachowski', 1999, 1300, 25, 'matrix.jpg');