const mongoose = require('mongoose');

const commentaireSchema = new mongoose.Schema({
    contenu: {
        type: String,
        required: true,
        trim: true,
    },
    internaute: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'internautes',
    },
    publication: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'publications',
    }
}, {timestamps: true});

module.exports = mongoose.model('commentaires', commentaireSchema);
