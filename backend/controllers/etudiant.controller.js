const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const db = require('../config/db');

const Etudiant = db.etudiants;
const Formation = db.formations;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getPhotoPath(file) {
  return file ? `/uploads/${file.filename}` : '';
}

function removePhoto(photoPath) {
  if (!photoPath) {
    return;
  }

  const fileName = photoPath.replace('/uploads/', '');
  const filePath = path.join(__dirname, '../uploads', fileName);

  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
}

function normalizeStudentPayload(body) {
  return {
    nom: body.nom?.trim(),
    prenom: body.prenom?.trim(),
    email: body.email?.trim().toLowerCase(),
    age: Number(body.age),
    niveau: body.niveau?.trim(),
    formation: body.formation?.trim()
  };
}

function sendValidationError(res, message) {
  return res.status(400).send({ success: false, message });
}

function isDuplicateEmailError(error) {
  return error?.code === 11000 && error?.keyPattern?.email;
}

async function formationExists(formationId) {
  if (!mongoose.isValidObjectId(formationId)) {
    return false;
  }

  return !!await Formation.exists({ _id: formationId });
}

async function validateStudentPayload(res, payload, currentId = null) {
  if (!payload.nom || !payload.prenom || !payload.email || !payload.age || !payload.niveau || !payload.formation) {
    sendValidationError(res, 'Tous les champs sont obligatoires.');
    return false;
  }

  if (payload.nom.length < 2 || payload.prenom.length < 2) {
    sendValidationError(res, 'Le nom et le prenom doivent contenir au moins 2 caracteres.');
    return false;
  }

  if (!Number.isInteger(payload.age) || payload.age < 16 || payload.age > 60) {
    sendValidationError(res, 'L age doit etre un nombre compris entre 16 et 60 ans.');
    return false;
  }

  if (!emailRegex.test(payload.email)) {
    sendValidationError(res, 'Veuillez saisir une adresse email valide.');
    return false;
  }

  if (!(await formationExists(payload.formation))) {
    sendValidationError(res, 'La formation selectionnee est invalide.');
    return false;
  }

  const existingEmail = await Etudiant.findOne({
    email: payload.email,
    ...(currentId ? { _id: { $ne: currentId } } : {})
  });

  if (existingEmail) {
    sendValidationError(res, 'Cet email est deja utilise par un autre etudiant.');
    return false;
  }

  return true;
}

exports.findAll = async (req, res) => {
  try {
    const data = await Etudiant.find().populate('formation').sort({ nom: 1, prenom: 1 });
    return res.send(data);
  } catch (error) {
    return res.status(500).send({ success: false, message: error.message });
  }
};

exports.findOne = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).send({ success: false, message: "ID d'etudiant invalide" });
  }

  try {
    const data = await Etudiant.findById(id).populate('formation');

    if (!data) {
      return res.status(404).send({ success: false, message: 'Etudiant non trouve' });
    }

    return res.send(data);
  } catch (error) {
    return res.status(500).send({ success: false, message: error.message });
  }
};

exports.create = async (req, res) => {
  const payload = normalizeStudentPayload(req.body);

  try {
    const isValid = await validateStudentPayload(res, payload);
    if (!isValid) {
      if (req.file) {
        removePhoto(getPhotoPath(req.file));
      }
      return;
    }

    const data = await new Etudiant({
      ...payload,
      photo: getPhotoPath(req.file)
    }).save();

    return res.status(201).send({ success: true, message: 'Etudiant cree avec succes', data });
  } catch (error) {
    if (req.file) {
      removePhoto(getPhotoPath(req.file));
    }

    if (isDuplicateEmailError(error)) {
      return sendValidationError(res, 'Cet email est deja utilise par un autre etudiant.');
    }

    return sendValidationError(res, 'Impossible d enregistrer cet etudiant pour le moment.');
  }
};

exports.update = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).send({ success: false, message: "ID d'etudiant invalide" });
  }

  const payload = normalizeStudentPayload(req.body);

  try {
    const existingEtudiant = await Etudiant.findById(id);
    if (!existingEtudiant) {
      if (req.file) {
        removePhoto(getPhotoPath(req.file));
      }
      return res.status(404).send({ success: false, message: `Etudiant id=${id} non trouve` });
    }

    const isValid = await validateStudentPayload(res, payload, id);
    if (!isValid) {
      if (req.file) {
        removePhoto(getPhotoPath(req.file));
      }
      return;
    }

    if (req.file) {
      payload.photo = getPhotoPath(req.file);
      removePhoto(existingEtudiant.photo);
    }

    const data = await Etudiant.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true
    }).populate('formation');

    return res.send({ success: true, message: 'Etudiant mis a jour avec succes', data });
  } catch (error) {
    if (req.file) {
      removePhoto(getPhotoPath(req.file));
    }

    if (isDuplicateEmailError(error)) {
      return sendValidationError(res, 'Cet email est deja utilise par un autre etudiant.');
    }

    return sendValidationError(res, 'Impossible de mettre a jour cet etudiant pour le moment.');
  }
};

exports.delete = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).send({ success: false, message: "ID d'etudiant invalide" });
  }

  try {
    const data = await Etudiant.findByIdAndDelete(id);

    if (!data) {
      return res.status(404).send({ success: false, message: 'Etudiant non trouve' });
    }

    removePhoto(data.photo);
    return res.send({ success: true, message: 'Etudiant supprime avec succes' });
  } catch (error) {
    return res.status(500).send({ success: false, message: error.message });
  }
};
