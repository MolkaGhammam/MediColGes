const express = require('express');
const app = express();
const cors = require('cors');
const chatRoute = require("./routers/chatRoute");
const messageRoute = require("./routers/messageRoute");

require("./db");
require('dotenv').config();
const port = 3000;
app.use(express.json());
app.use(cors());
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