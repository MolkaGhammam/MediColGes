const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    nom: {
        type: String,
        required: true,
        trim: true
    },
    prenom: {
        type: String,
        required: true,
        trim: true
    },
    image: {
        type: String,
        trim: true
    },
    telephone: {
        type: String,
        required: true,
        trim: true
    },
    email:{
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        trim: true
    },
    verified: {
        type: Boolean,
        default: true
    },
    codeVerification: {
        type: String,
        trim: true
    },
    resetToken: {
        type: String,
    }
}, {timestamps: true});
userSchema.statics.getUserDetails = function(userId) {
    return this.findById(userId).select("nom prenom image").lean();
  };
module.exports = mongoose.model("users", userSchema);