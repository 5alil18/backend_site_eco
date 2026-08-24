const product = require("../models/productModel");
const category = require("../models/categoryModel");

////////////////////////get all product
const getAllProduct = async () => {
  const getAllProduct = await product.find().populate("category", "name");
  if (getAllProduct.length === 0) {
    throw new Error("no products yet");
  }
  return getAllProduct;
};

////////////////////// create product

const createProduct = async (data) => {
  const Category = await category.findById(data.category);
  if (!Category) {
    throw new Error(
      "this category not found , you should create a new category",
    );
  }
  const Product = await product.create(data);
  await Product.populate("category", "name");
  return Product;
};
//////////////////// delete product
const deleteProduct = async (id) => {
  const deleteProduct = await product.findByIdAndDelete(id);
  if (!deleteProduct) {
    throw new Error("product not found");
  }
  return deleteProduct;
};

/////////////////update product

const updateProduct = async (id, data) => {
  const Product = await product.findById(id);
  if (!Product) {
    throw new Error("product not found");
  }
  if (data.category) {
    const Category = await category.findById(data.category);
    if (!Category) {
      throw new Error("categoory not found");
    }
  }
  const update = await product.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });

  await update.populate("category", "name");
  return update;
};

/////////////////// get product by name
const getProductByName = async (name) => {
  const Product = await product
    .find({
      name: {
        $regex: name,
        $options: "i",
      },
    })
    .populate("category", "name");

  if (Product.length === 0) {
    throw new Error("we dont have any product with this name");
  }

  return Product;
};
////////////////////////////get product by min max price
const getProductByPrice = async (min, max) => {
  const Product = await product
    .find({
      prix: {
        $gte: min,
        $lte: max,
      },
    })
    .populate("category", "name");
  if (Product.length === 0) {
    throw new Error("product not found");
  }

  return Product;
};
////////////////////////// get products by category
const getProductByCategory = async (categoryId) => {
  const Product = await product
    .find({ category: categoryId })
    .populate("category", "name");
  if (Product.length === 0) {
    throw new Error("this category has no product yet");
  }
  return Product;
};

module.exports = {
  getAllProduct,
  createProduct,
  deleteProduct,
  getProductByCategory,
  getProductByName,
  getProductByPrice,
  updateProduct,
};
