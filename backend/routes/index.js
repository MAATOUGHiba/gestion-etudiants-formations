module.exports = (app) => {
  const router = require('express').Router();
  const authController = require('../controllers/auth.controller');
  const etudiantController = require('../controllers/etudiant.controller');
  const formationController = require('../controllers/formation.controller');
  const { verifyToken } = require('../middleware/auth.middleware');
  const upload = require('../middleware/upload.middleware');

  router.post('/auth/login', authController.login);

  router.get('/etudiants', etudiantController.findAll);
  router.get('/etudiants/:id', etudiantController.findOne);
  router.post('/etudiants', verifyToken, upload.single('photo'), etudiantController.create);
  router.put('/etudiants/:id', verifyToken, upload.single('photo'), etudiantController.update);
  router.delete('/etudiants/:id', verifyToken, etudiantController.delete);

  router.get('/formations', formationController.findAll);
  router.get('/formations/:id', formationController.findOne);
  router.post('/formations', verifyToken, formationController.create);
  router.put('/formations/:id', verifyToken, formationController.update);
  router.delete('/formations/:id', verifyToken, formationController.delete);

  app.use('/api', router);
};
