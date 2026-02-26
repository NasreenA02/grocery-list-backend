const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const {
  addItem,
  getItems,
  updateItem,
  deleteItem,
} = require("../controllers/itemController");

router.post("/", auth, addItem);
router.get("/:list_id", auth, getItems);
router.put("/:id", auth, updateItem);
router.delete("/:id", auth, deleteItem);

module.exports = router;