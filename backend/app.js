const express = require('express');
const cors = require('cors');
const path = require('path');
const config = require('./config/env');
const db = require('./config/db');

const app = express();

app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

db.mongoose.connect(db.url, {})
  .then(() => {
    console.log('Connecte a MongoDB');
  })
  .catch((error) => {
    console.error('Erreur MongoDB:', error.message);
  });

app.get('/', (req, res) => {
  res.send({ message: 'API Gestion Etudiants fonctionne' });
});

app.get('/api/health', (req, res) => {
  res.send({ success: true, message: 'API disponible', port: config.port });
});

require('./routes')(app);

app.use((error, req, res, next) => {
  if (error.message) {
    return res.status(400).send({ success: false, message: error.message });
  }

  return next();
});

app.use((req, res) => {
  res.status(404).send({ success: false, message: 'Route non trouvee' });
});

app.listen(config.port, () => {
  console.log('Listening on port', config.port);
});

module.exports = app;
