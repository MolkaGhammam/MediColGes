const express = require('express');
const app = express();
const cors = require('cors');
const chatRoute = require("./routers/chatRoute");
const messageRoute = require("./routers/messageRoute");

require("./db");
require('dotenv').config();
const port = 3000;

app.use(express.json());

 // Use this after the variable declaration

//Enable CORS globally
app.use(cors({
  origin: 'http://localhost:5173', // Allow only this origin
  methods: ['GET', 'POST'], // Allow only GET and POST methods
 credentials:true,
}));

app.use("/api/chats", chatRoute);
app.use("/api/messages", messageRoute);

// Importation des routes
const authentificationRouter = require("./routers/authentificationRouter")
app.use("/authentification", authentificationRouter)

const superAdminRouter = require("./routers/superAdminRouter")
app.use("/superAdmin", superAdminRouter)

const internauteRouter = require("./routers/internauteRouter")
app.use("/internaute", internauteRouter)

const patientRouter = require("./routers/patientRouter")
app.use("/patient", patientRouter)

app.get('/getImage/:img', function(req,res){
    res.sendFile(__dirname + '/storage/' + req.params.img)
})

// Démarrage du serveur
app.listen(port, function() {
    console.log(`Le serveur est en cours d'exécution, veuillez ouvrir dans votre navigateur à l'adresse http://localhost:${port}`);
});
