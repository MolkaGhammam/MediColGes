const mongoose = require('mongoose');

const domaineProfessionnelSchema = new mongoose.Schema({
  domaine: {
    type: String,
    required: true,
    unique: true,
  }
}, {timestamps: true});

module.exports = mongoose.model('domaineProfessionnel', domaineProfessionnelSchema);
