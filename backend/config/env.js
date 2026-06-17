require('dotenv').config();

module.exports = {
  port: Number(process.env.PORT) || 3000,
  dbUrl: process.env.DB_URL || process.env.DATABASE_URL || 'mongodb://127.0.0.1:27017/gestion_etudiants',
  jwtSecret: process.env.JWT_SECRET || 'gestion-etudiants-secret'
};
