const express = require("express");
// const express = require("express");
const app = express();
const axios = require("axios");
const cors = require("cors");
const Color = require("colors");
const formsRouter = require("./routers/forms.routes.js");
const ProjectRoutes = require("./routers/Poject.routes.js");
const ResponseRoutes = require("./routers/response.routes.js");
const chatRoute = require("./routers/chatRoute");
const messageRoute = require("./routers/messageRoute");
require("./db");
require("dotenv").config();
const port = 3000;

app.use(express.json());
app.use(cors());

//chat
app.use("/api/chats", chatRoute);
app.use("/api/messages", messageRoute);
// Importation des routes
const authentificationRouter = require("./routers/authentificationRouter");
app.use("/authentification", authentificationRouter);

const superAdminRouter = require("./routers/superAdminRouter");
app.use("/superAdmin", superAdminRouter);

const internauteRouter = require("./routers/internauteRouter");
app.use("/internaute", internauteRouter);

const patientRouter = require("./routers/patientRouter");
app.use("/patient", patientRouter);

const organizationRoutes = require("./routers/organizationRoutes");
app.use("/organizations", organizationRoutes);

const subCategoryRoutes = require("./routers/subCategoryRoutes");
app.use("/sub-categories", subCategoryRoutes);

const categoryRoutes = require("./routers/categoryRoutes");
app.use("/categories", categoryRoutes);

const feedbackRouter = require("./routers/feedbackRouter");
app.use("/feedback", feedbackRouter);

app.get("/getImage/:img", function (req, res) {
  res.sendFile(__dirname + "/storage/" + req.params.img);
});

const domaineProfessionnelRouter = require("./routers/domaineProfessionnelRouter");
app.use("/domaineProfessionnel", domaineProfessionnelRouter);

const publicationRouter = require("./routers/publicationRouter");
app.use("/publication", publicationRouter);

const commentaireRouter = require("./routers/commentaireRouter");
app.use("/commentaire", commentaireRouter);

app.get("/getImage/:img", function (req, res) {
  res.sendFile(__dirname + "/storage/" + req.params.img);
});

app.use("/forms", formsRouter);
// app.use("/response", responseForms);
app.use("/project", ProjectRoutes);
app.use("/response", ResponseRoutes);
// Démarrage du serveur
app.listen(port, function () {
  console.log(
    `Le serveur est en cours d'exécution, veuillez ouvrir dans votre navigateur à l'adresse http://localhost:${port}`
      .bgYellow.yellow
  );
});
