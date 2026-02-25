const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const { createList, getLists, deleteList } = require("../controllers/listController");

router.post("/", auth, createList);
router.get("/", auth, getLists);
router.delete("/:id", auth, deleteList);

module.exports = router;