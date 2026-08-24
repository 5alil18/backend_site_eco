const express = require("express");
const router = express.Router();

const {
  getAllProductController,
  getProductByPriceController,
  getProductByNameController,
  getProductByCategoryController,
  deleteProductController,
  updateProductController,
  createProductController,
} = require("../controllers/productController");

const authMiddleWare = require("../middleWare/authMidlleWare");
const roleMiddleWare = require("../middleWare/roleMiddleWare");
const upload = require("../middleWare/uploadMidedleWare");

router.get("/", getAllProductController);
router.get("/name", getProductByNameController);
router.get("/price", getProductByPriceController);
router.get("/productByCategory/:categoryId", getProductByCategoryController);
router.delete(
  "/delete/:id",
  authMiddleWare,
  roleMiddleWare("admin"),
  deleteProductController,
);
router.post(
  "/create",
  authMiddleWare,
  roleMiddleWare("admin"),
  upload.single("image"),
  createProductController,
);
router.put(
  "/update/:id",
  authMiddleWare,
  roleMiddleWare("admin"),
  upload.single("image"),
  updateProductController,
);

module.exports = router;
