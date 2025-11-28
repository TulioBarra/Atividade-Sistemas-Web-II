const { Router } = require("express");
const router = Router();

const SalesController = require("./sales.controller");

router.post("/", SalesController.create);
router.get("/", SalesController.findAll);
router.get("/:id", SalesController.findOne);
router.put("/:id", SalesController.update);
router.delete("/:id", SalesController.remove);

module.exports = router;
