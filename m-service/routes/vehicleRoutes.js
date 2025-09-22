let express = require("express");
let router = express.Router();
let Controllers = require("../controllers");

// Get all vehicles (with optional filtering)
router.get('/', (req, res) => {
  Controllers.vehicleController.getVehicles(req, res);
});

// Get a specific vehicle by ID
router.get('/:id', (req, res) => {
  Controllers.vehicleController.getVehicleById(req, res);
});

module.exports = router;