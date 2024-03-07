const internauteController = require("../controllers/internauteController");
const route = require("express").Router();
const upload = require("../middleware/upload");
const authentificationMiddleware = require('../middleware/autorisation');

route.post("/add", upload.single("photo"), internauteController.create);
route.put("/update/:id", upload.single("photo"), authentificationMiddleware.autorisation, internauteController.update);
route.get("/", internauteController.read);
route.delete("/delete/:id", authentificationMiddleware.autorisation, internauteController.delete);
route.get("/getById/:id", internauteController.getById);

module.exports = route;