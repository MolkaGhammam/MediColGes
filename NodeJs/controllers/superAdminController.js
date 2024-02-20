const superAdminModel = require("../models/superAdminModel");


module.exports = {
    getById: async (req, res) => {
        try {
            const { id } = req.params;

            const superAdmin = await superAdminModel.findById(id);

            if (!superAdmin) {
                return res.status(404).json({ success: false, message: "SuperAdmin not found", data: null });
            }

            res.status(200).json({ success: true, message: "Success", data: superAdmin });
        } catch (error) {
            res.status(400).json({ success: false, message: "Error: " + error, data: null });
        }
    }
}