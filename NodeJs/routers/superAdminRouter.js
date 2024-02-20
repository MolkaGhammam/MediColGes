const superAdminController = require("../controllers/superAdminController");
const route = require("express").Router();
const authentificationMiddleware = require('../middleware/autorisation');

route.get("/getById/:id", authentificationMiddleware.autorisation, superAdminController.getById);

module.exports = route;