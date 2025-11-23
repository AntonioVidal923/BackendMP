const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/indicios.controller");

router.get("/expediente/:idExpediente", ctrl.getByExpediente);
router.post("/", ctrl.create);
router.put("/", ctrl.update);
router.delete("/:id", ctrl.delete);

module.exports = router;
