const express = require("express");
const router = express.Router();

const {
  getAllCategoryController,
  getCategoryByIdController,
  createCategoryController,
  updateCategoryController,
  deleteCategoryController,
} = require("../controllers/categoryController");

router.get("/", getAllCategoryController);
router.get("/:id", getCategoryByIdController);
router.post("/create", createCategoryController);
router.put("/update/:id", updateCategoryController);
router.delete("/delete/:id", deleteCategoryController);

module.exports = router;
