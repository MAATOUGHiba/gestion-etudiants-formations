const mongoose = require('mongoose');
const db = require('../config/db');

const Formation = db.formations;
const Etudiant = db.etudiants;

function normalizeFormationPayload(body) {
  return {
    nom: body.nom?.trim(),
    description: body.description?.trim() || '',
    duree: body.duree?.trim() || '',
    domaine: body.domaine?.trim() || ''
  };
}

function sendValidationError(res, message) {
  return res.status(400).send({ success: false, message });
}

async function validateFormationPayload(res, payload, currentId = null) {
  if (!payload.nom) {
    sendValidationError(res, 'Le nom est obligatoire.');
    return false;
  }

  if (payload.nom.length < 2) {
    sendValidationError(res, 'Le nom doit contenir au moins 2 caracteres.');
    return false;
  }

  const duplicate = await Formation.findOne({
    nom: payload.nom,
    ...(currentId ? { _id: { $ne: currentId } } : {})
  });

  if (duplicate) {
    sendValidationError(res, 'Une formation avec ce nom existe deja.');
    return false;
  }

  return true;
}

exports.findAll = async (req, res) => {
  try {
    const data = await Formation.find().sort({ nom: 1 });
    return res.send(data);
  } catch (error) {
    return res.status(500).send({ success: false, message: error.message });
  }
};

exports.findOne = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).send({ success: false, message: 'ID de formation invalide' });
  }

  try {
    const data = await Formation.findById(id);
    if (!data) {
      return res.status(404).send({ success: false, message: 'Formation non trouvee' });
    }

    return res.send(data);
  } catch (error) {
    return res.status(500).send({ success: false, message: error.message });
  }
};

exports.create = async (req, res) => {
  const payload = normalizeFormationPayload(req.body);

  try {
    const isValid = await validateFormationPayload(res, payload);
    if (!isValid) {
      return;
    }

    const data = await new Formation(payload).save();
    return res.status(201).send({ success: true, message: 'Formation creee avec succes', data });
  } catch (error) {
    return res.status(400).send({ success: false, message: error.message });
  }
};

exports.update = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).send({ success: false, message: 'ID de formation invalide' });
  }

  const payload = normalizeFormationPayload(req.body);

  try {
    const existingFormation = await Formation.findById(id);
    if (!existingFormation) {
      return res.status(404).send({ success: false, message: 'Formation non trouvee' });
    }

    const isValid = await validateFormationPayload(res, payload, id);
    if (!isValid) {
      return;
    }

    const data = await Formation.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true
    });

    return res.send({ success: true, message: 'Formation mise a jour avec succes', data });
  } catch (error) {
    return res.status(400).send({ success: false, message: error.message });
  }
};

exports.delete = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).send({ success: false, message: 'ID de formation invalide' });
  }

  try {
    const formation = await Formation.findById(id);
    if (!formation) {
      return res.status(404).send({ success: false, message: 'Formation non trouvee' });
    }

    const relatedStudents = await Etudiant.countDocuments({ formation: id });
    if (relatedStudents > 0) {
      return res.status(400).send({
        success: false,
        message: 'Impossible de supprimer une formation assignee a des etudiants.'
      });
    }

    await Formation.findByIdAndDelete(id);
    return res.send({ success: true, message: 'Formation supprimee avec succes' });
  } catch (error) {
    return res.status(500).send({ success: false, message: error.message });
  }
};
