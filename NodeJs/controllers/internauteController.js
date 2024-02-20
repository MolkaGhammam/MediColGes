const internauteModel = require("../models/internauteModel");
const bcrypt = require('bcrypt');
const saltRounds = 10;
const nodemailer = require("nodemailer");
const crypto = require('crypto');
const Joi = require('joi');


var transport = nodemailer.createTransport({
    host: process.env.MAILTRAP_HOST,
    port: process.env.MAILTRAP_PORT,
    auth: {
      user: process.env.MAILTRAP_USER,
      pass: process.env.MAILTRAP_PASSWORD
    }
});

module.exports = {
    create: async (req, res) => {
        try {
            const schemaVal = Joi.object({
                nom: Joi.string().required(),
                prenom: Joi.string().required(),
                image: Joi.string(),
                telephone: Joi.string(),
                email: Joi.string().email().required(),
                password: Joi.string().min(8).max(30).regex(/[a-zA-Z0-9]{3,30}/).required(),
                specialite: Joi.string(),
                numeroLicenceProfessionnelle: Joi.string()
            });
    
            const { error, value } = schemaVal.validate(req.body);
            if (error) {
                return res.status(400).json({ error: error.details[0].message });
            };
    
            req.body.image = req.file.filename;
            const plainPassword = req.body.password;
            const hashedPassword = await bcrypt.hash(plainPassword, saltRounds);
    
            const internaute = new internauteModel({
                ...req.body, 
                password: hashedPassword,
                codeVerification: crypto.randomBytes(20).toString('hex')
            });
    
            const item = await internaute.save();
    
            transport.sendMail({
                from: "MediColGes",
                to: item.email,
                subject: "Inscription",
                text: "Inscrit avec succès",
                html: `<!DOCTYPE html>
                        <html lang="en">
                        <head>
                            <meta charset="UTF-8">
                            <meta name="viewport" content="width=device-width, initial-scale=1.0">
                            <title>Document</title>
                        </head>
                        <body>
                            <b>Inscrit avec succès</b>
                            <a href='http://localhost:3000/authentification/verify/${item.codeVerification}'>Cliquez ici pour vérifier votre compte</a>
                        </body>
                        </html>`
            });
    
            res.status(201).json({ success: true, message: "success", data: item });
    
        } catch (error) {
            res.status(400).json({ success: false, message: "error" + error, data: null });
        }
    },
    update: async (req, res) => {
        try {
            const { id } = req.params;

            const schemaVal = Joi.object({
                nom: Joi.string().required(),
                prenom: Joi.string().required(),
                image: Joi.string(),
                telephone: Joi.string(),
                email: Joi.string().email().required(),
                password: Joi.string().min(8).max(30).regex(/[a-zA-Z0-9]{3,30}/).required(),
                specialite: Joi.string(),
                numeroLicenceProfessionnelle: Joi.string()
            })
            const { error, value } = schemaVal.validate(req.body);
            if(error){
                return res.status(400).json({error:error.details[0].message})
            };

            
            const { password, ...updateData } = req.body;
            
            updateData.image = req.file?.filename

            if (password) {
                const hashedPassword = await bcrypt.hash(password, saltRounds);
                updateData.password = hashedPassword;
            }

            const internaute = await internauteModel.findByIdAndUpdate(id, updateData, { new: true });

            if (!internaute) {
                return res.status(404).json({ success: false, message: "Internaute not found", data: null });
            }

            res.status(200).json({ success: true, message: "Internaute updated successfully", data: internaute });
        } catch (error) {
            res.status(400).json({ success: false, message: "Error: " + error, data: null });
        }
    },
    read: async (req, res) => {
        try {
            const internautes = await internauteModel.find();
            res.status(200).json({ success: true, message: "Success", data: internautes });
        } catch (error) {
            res.status(400).json({ success: false, message: "Error: " + error, data: null });
        }
    },
    delete: async (req, res) => {
        try {
            const { id } = req.params;

            const internaute = await internauteModel.findByIdAndDelete(id);

            if (!internaute) {
                return res.status(404).json({ success: false, message: "Internaute not found", data: null });
            }

            res.status(200).json({ success: true, message: "Internaute deleted successfully", data: null });
        } catch (error) {
            res.status(400).json({ success: false, message: "Error: " + error, data: null });
        }
    },
    getById: async (req, res) => {
        try {
            const { id } = req.params;

            const internaute = await internauteModel.findById(id);
            
            if (!internaute) {
                return res.status(404).json({ success: false, message: "Internaute not found", data: null });
            }

            res.status(200).json({ success: true, message: "Success", data: internaute });
        } catch (error) {
            res.status(400).json({ success: false, message: "Error: " + error, data: null });
        }
    }
}