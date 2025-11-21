require('dotenv').config();

const sqlite3 = require('sqlite3').verbose();

// Gunakan default jika .env tidak ada
const DB_SOURCE = process.env.DB_SOURCE || './database.db';

const db = new sqlite3.Database(DB_SOURCE, (err) => {
  if (err) {
    console.error(" Gagal terhubung ke database:", err.message);
  } else {
    console.log(' Terhubung ke basis data SQLite.');

    // Buat tabel directors
    db.run(`
      CREATE TABLE IF NOT EXISTS directors (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        nationality TEXT
      )
    `);

    // Buat tabel users
    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL
      )
    `);

    // (Opsional) Buat tabel movies juga, agar server.js tidak error
    db.run(`
      CREATE TABLE IF NOT EXISTS movies (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        director TEXT NOT NULL,
        year INTEGER NOT NULL,
        user_id INTEGER,
        FOREIGN KEY (user_id) REFERENCES users (id)
      )
    `);
  }
});

module.exports = db;
