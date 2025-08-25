// config/database.js
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('crud_db', 'root', '', {
  host: 'localhost',
  port: 3307,  // tambahin port kalau MySQL pakai 3307
  dialect: 'mysql'
});

module.exports = sequelize;   // ✅ langsung export instance
