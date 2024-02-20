const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const SuperAdmin = require('./models/superAdminModel');

// Définition de l'option strictQuery à false pour éviter l'avertissement de dépréciation
mongoose.set('strictQuery', false);

// Options de connexion recommandées
const options = {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  useCreateIndex: true,
  useFindAndModify: false,
};

// URL de connexion MongoDB
const url = "mongodb://0.0.0.0:27017/MediColGes";

// Connexion à MongoDB avec gestion des promesses
mongoose.connect(url, options).then(() => {
  console.log('Connecté avec succès à MongoDB');
  ensureSuperAdminExists();
}).catch(err => {
  console.error('Erreur lors de la connexion à MongoDB:', err);
});

async function ensureSuperAdminExists() {
  try {
    const superAdminExists = await SuperAdmin.findOne();
    if (!superAdminExists) {
      const hashedPassword = await bcrypt.hash(process.env.SUPERADMIN_PASSWORD, 10);
      const newSuperAdmin = new SuperAdmin({
        nom: process.env.SUPERADMIN_NOM,
        prenom: process.env.SUPERADMIN_PRENOM,
        telephone: process.env.SUPERADMIN_TELEPHONE,
        image: process.env.SUPERADMIN_IMAGE,
        email: process.env.SUPERADMIN_EMAIL,
        password: hashedPassword,
        verified: true,
      });

      await newSuperAdmin.save();
      console.log('Le compte Super Admin a été créé avec succès.');
    } else {
      console.log('Un compte Super Admin existe déjà.');
    }
  } catch (error) {
    console.error('Erreur lors de la création du compte Super Admin:', error);
  }
}
