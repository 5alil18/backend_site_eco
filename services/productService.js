const product = require("../models/productModel");
const category = require("../models/categoryModel");
const { redisClient } = require("../config/redis");

////////////////////////get all product
const getAllProduct = async () => {
  ////////////implmente redis
  const cacheKey = "product:all";
  const cachedProduct = await redisClient.get(cacheKey);
  if (cachedProduct) {
    return JSON.parse(cachedProduct);
  }

  ////////////////////else
  const Product = await product.find().populate("category", "name");
  if (Product.length === 0) {
    throw new Error("no products yet");
  }

  //////////////// khznha 1 h fi redis
  await redisClient.setEx(cacheKey, 3600, JSON.stringify(Product));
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

  const cacheKey = "product:all";
  await redisClient.del(cacheKey);
  return Product;
};
//////////////////// delete product
const deleteProduct = async (id) => {
  const deleteProduct = await product.findByIdAndDelete(id);
  if (!deleteProduct) {
    throw new Error("product not found");
  }
  const cacheKey = "product:all";
  await redisClient.del(cacheKey);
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

  const cacheKey = "product:all";
  await redisClient.del(cacheKey);
  return update;
};

/////////////////// get product by name
const getProductByName = async (name) => {
  ///////implimenter le caching
  const cacheKey = `product:name:${name}`;
  const cachedProduct = await redisClient.get(cacheKey);
  if (cachedProduct) {
    return JSON.parse(cachedProduct);
  }

  const Product = await product
    .find({
      name: {
        //////////////////key of database
        $regex: name,
        $options: "i",
      },
    })
    .populate("category", "name");

  if (Product.length === 0) {
    throw new Error("we dont have any product with this name");
  }
  await redisClient.setEx(cacheKey, 3600, JSON.stringify(Product));
  return Product;
};

////////////////////////////get product by min max price
const getProductByPrice = async (min, max) => {
  const cacheKey = `product:price:${min}:${max}`;

  const cachedProduct = await redisClient.get(cacheKey);
  if (cachedProduct) {
    return JSON.parse(cachedProduct);
  }
  const Product = await product
    .find({
      prix: {
        ///////////////key of database
        $gte: min,
        $lte: max,
      },
    })
    .populate("category", "name");
  if (Product.length === 0) {
    throw new Error("product not found");
  }
  await redisClient.setEx(cacheKey, 3600, JSON.stringify(Product));
  return Product;
};
////////////////////////// get products by category
const getProductByCategory = async (categoryId) => {
  const cacheKey = `product:category:${categoryId}`;
  const cachedProduct = await redisClient.get(cacheKey);
  if (cachedProduct) {
    return JSON.parse(cachedProduct);
  }
  const Product = await product
    .find({ category: categoryId })
    .populate("category", "name");
  if (Product.length === 0) {
    throw new Error("this category has no product yet");
  }

  await redisClient.setEx(cacheKey, 3600, JSON.stringify(Product));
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
