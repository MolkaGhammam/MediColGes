const express = require('express');
const app = express();
const cors = require('cors');
require("./db");
require('dotenv').config();
const port = 3000;

app.use(express.json());
app.use(cors());

// Importation des routes
const authentificationRouter = require("./routers/authentificationRouter")
app.use("/authentification", authentificationRouter)

const superAdminRouter = require("./routers/superAdminRouter")
app.use("/superAdmin", superAdminRouter)

const sousAdminRouter = require("./routers/sousAdminRouter")
app.use("/sousAdmin", sousAdminRouter)

const membreCoordinateurRouter = require("./routers/membreCoordinateurRouter")
app.use("/membreCoordinateur", membreCoordinateurRouter)

const membreParticipantRouter = require("./routers/membreParticipantRouter")
app.use("/membreParticipant", membreParticipantRouter)

const patientRouter = require("./routers/patientRouter")
app.use("/patient", patientRouter)




app.get('/getImage/:img', function(req,res){
    res.sendFile(__dirname + '/storage/' + req.params.img)
})


// Démarrage du serveur
app.listen(port, function() {
    console.log(`Le serveur est en cours d'exécution, veuillez ouvrir dans votre navigateur à l'adresse http://localhost:${port}`);
});