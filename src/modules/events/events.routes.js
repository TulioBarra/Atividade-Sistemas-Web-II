const { Router } = require("express");
const router = Router();

const EventsController = require("./events.controller");

// CREATE
router.post("/", EventsController.create);

// READ ALL
router.get("/", EventsController.findAll);

// READ ONE
router.get("/:id", EventsController.findOne);

// UPDATE
router.put("/:id", EventsController.update);

// DELETE
router.delete("/:id", EventsController.remove);

module.exports = router;
