const internauteController = require("../controllers/internauteController");
const route = require("express").Router();
const upload = require("../middleware/upload");
const authentificationMiddleware = require('../middleware/autorisation');

route.post("/add", upload.single("photo"), internauteController.create);
route.put("/update/:id", upload.single("photo"), authentificationMiddleware.autorisation, internauteController.update);
route.get("/", authentificationMiddleware.autorisation, internauteController.read);
route.delete("/delete/:id", authentificationMiddleware.autorisation, internauteController.delete);
route.get("/getById/:id", authentificationMiddleware.autorisation, internauteController.getById);

module.exports = route;