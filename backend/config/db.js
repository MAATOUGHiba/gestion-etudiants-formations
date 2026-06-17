const mongoose = require('mongoose');
const config = require('./env');

mongoose.Promise = global.Promise;
mongoose.set('strictQuery', false);

const db = {
  mongoose,
  url: config.dbUrl
};

db.etudiants = require('../models/etudiant.model')(mongoose);
db.formations = require('../models/formation.model')(mongoose);
db.admins = require('../models/admin.model')(mongoose);

module.exports = db;
