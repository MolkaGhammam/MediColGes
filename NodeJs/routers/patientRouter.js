const patientController = require("../controllers/patientController");
const route = require("express").Router();
const upload = require("../middleware/upload");
const authentificationMiddleware = require('../middleware/autorisation');

route.post("/add", upload.single("photo"), patientController.create);
route.put("/update/:id", upload.single("photo"), authentificationMiddleware.autorisation, patientController.update);
route.get("/", authentificationMiddleware.autorisation, patientController.read);
route.delete("/delete/:id", authentificationMiddleware.autorisation, patientController.delete);
route.get("/getById/:id", authentificationMiddleware.autorisation, patientController.getById);

module.exports = route;