const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const {
  createList,
  getLists,
  updateList,
  deleteList,
} = require("../controllers/listController");

router.post("/", auth, createList);
router.get("/", auth, getLists);
router.put("/:id", auth, updateList);
router.delete("/:id", auth, deleteList);

module.exports = router;