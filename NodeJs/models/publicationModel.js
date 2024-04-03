const mongoose = require('mongoose');

const publicationSchema = new mongoose.Schema({
    titre: {
        type: String,
        required: true,
        trim: true,
    },
    contenu: {
        type: String,
        required: true,
        trim: true,
    },
    internaute: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'internautes',
    },
    commentaires: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'commentaires',
        },
    ]
}, {timestamps: true});

module.exports = mongoose.model('publications', publicationSchema);
