require('dotenv').config();
const bcrypt = require('bcryptjs');
const db = require('../config/db');

const formationsDemo = [
  {
    nom: 'Genie Informatique',
    description: 'Formation orientee developpement logiciel et web.',
    duree: '3 ans',
    domaine: 'Informatique'
  },
  {
    nom: 'Reseaux et Telecommunications',
    description: 'Formation pour les infrastructures reseau et systemes.',
    duree: '3 ans',
    domaine: 'Telecommunications'
  }
];

async function seed() {
  try {
    await db.mongoose.connect(db.url, {});

    let formations = await db.formations.find();
    if (formations.length === 0) {
      formations = await db.formations.insertMany(formationsDemo);
    }

    const etudiantsCount = await db.etudiants.countDocuments();
    if (etudiantsCount === 0 && formations.length > 0) {
      await db.etudiants.insertMany([
        {
          nom: 'Ben Ali',
          prenom: 'Sara',
          email: 'sara.benali@gmail.com',
          age: 21,
          niveau: 'L3',
          formation: formations[0]._id,
          photo: ''
        },
        {
          nom: 'Diallo',
          prenom: 'Moussa',
          email: 'moussa.ali@gmail.com',
          age: 24,
          niveau: 'M1',
          formation: formations[1]._id,
          photo: ''
        }
      ]);
    }

    const hashedPassword = await bcrypt.hash('admin123', 10);

    await db.admins.deleteMany({ email: 'admin@gestionetudiants.com' });
    await db.admins.findOneAndUpdate(
      { email: 'admin@gmail.com' },
      { email: 'admin@gmail.com', password: hashedPassword },
      { upsert: true, returnDocument: 'after', setDefaultsOnInsert: true }
    );

    console.log('Donnees de demonstration pretes.');
    console.log('Admin configure: admin@gmail.com');
  } catch (error) {
    console.error('Erreur de seed:', error.message);
  } finally {
    await db.mongoose.connection.close();
  }
}

seed();
