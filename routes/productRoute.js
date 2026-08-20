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
