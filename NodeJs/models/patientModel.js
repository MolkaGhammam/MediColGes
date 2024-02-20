const mongoose = require("mongoose");
const userModel = require("../models/userModel");

const patientSchema = new mongoose.Schema({
    sexe: {
        type: String,
        required: true,
        trim: true
    },
    dateNaissance: {
        type: Date,
        required: true
    },
    maladies: {
        type: [String],
        required: true,
        trim: true
    }
}, {timestamps: true});

module.exports = userModel.discriminator("patients", patientSchema);