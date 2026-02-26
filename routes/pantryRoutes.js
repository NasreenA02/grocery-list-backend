const express = require("express");
const router = express.Router();
const pantryController = require("../controllers/pantryController");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/", authMiddleware, pantryController.getPantryItems);
router.post("/", authMiddleware, pantryController.addPantryItem);
router.delete("/:id", authMiddleware, pantryController.deletePantryItem);

module.exports = router;