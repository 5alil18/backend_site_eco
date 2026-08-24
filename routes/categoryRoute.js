const express = require("express");
const router = express.Router();

const {
  getAllCategoryController,
  getCategoryByIdController,
  createCategoryController,
  updateCategoryController,
  deleteCategoryController,
} = require("../controllers/categoryController");

const authMiddleWare = require("../middleWare/authMidlleWare");
const roleMiddleWare = require("../middleWare/roleMiddleWare");

router.get("/", getAllCategoryController);
router.get("/:id", getCategoryByIdController);
router.post(
  "/create",
  authMiddleWare,
  roleMiddleWare("admin"),
  createCategoryController,
);
router.put(
  "/update/:id",
  authMiddleWare,
  roleMiddleWare("admin"),
  updateCategoryController,
);
router.delete(
  "/delete/:id",
  authMiddleWare,
  roleMiddleWare,
  deleteCategoryController,
);

module.exports = router;
