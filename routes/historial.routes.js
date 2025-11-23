const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/historial.controller");

router.get("/expediente/:idExpediente", ctrl.getByExpediente);
router.post("/", ctrl.create);
router.delete("/:id", ctrl.delete);

module.exports = router;
