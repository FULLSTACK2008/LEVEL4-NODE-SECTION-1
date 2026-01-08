
CREATE DATABASE kigali_innovation;
USE kigali_innovation;

CREATE TABLE clients (
  ID INT AUTO_INCREMENT PRIMARY KEY,
  Names VARCHAR(100),
  Sex VARCHAR(10),
  Address VARCHAR(100),
  Phone VARCHAR(20),
  Email VARCHAR(100)
);
