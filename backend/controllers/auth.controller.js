const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const config = require('../config/env');
const db = require('../config/db');

const Admin = db.admins;

exports.login = async (req, res) => {
  try {
    const email = req.body.email?.trim().toLowerCase();
    const { password } = req.body;

    if (!email || !password) {
      return res.status(400).send({ success: false, message: 'Email et mot de passe requis' });
    }

    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(401).send({ success: false, message: 'Identifiants invalides' });
    }

    const isPasswordValid = await bcrypt.compare(password, admin.password);
    if (!isPasswordValid) {
      return res.status(401).send({ success: false, message: 'Identifiants invalides' });
    }

    const token = jwt.sign(
      { id: admin._id, email: admin.email },
      config.jwtSecret,
      { expiresIn: '8h' }
    );

    return res.send({
      success: true,
      token,
      admin: {
        id: admin._id,
        email: admin.email
      }
    });
  } catch (error) {
    return res.status(500).send({ success: false, message: error.message });
  }
};
