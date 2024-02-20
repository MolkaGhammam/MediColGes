const mongoose = require("mongoose");
const userModel = require("../models/userModel");

const internauteSchema = new mongoose.Schema({
    specialite: {
        type: String,
        required: true,
        trim: true
    },
    numeroLicenceProfessionnelle: {
        type: String,
        required: true,
        trim: true
    }
}, {timestamps: true});

module.exports = userModel.discriminator("internautes", internauteSchema);