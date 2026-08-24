const {
  getAllProduct,
  createProduct,
  deleteProduct,
  getProductByCategory,
  getProductByName,
  getProductByPrice,
  updateProduct,
} = require("../services/productService");

const getAllProductController = async (req, res) => {
  try {
    const product = await getAllProduct();
    res.status(200).json({
      data: product,
      msg: "all product",
    });
  } catch (e) {
    res.status(500).send(e.message);
  }
};

const createProductController = async (req, res) => {
  try {
    const productData = {
      ...req.body,
      image: req.file ? req.file.filename : "",
    };
    const created = await createProduct(productData);
    res.status(201).json({
      msg: "product created successfuly",
      data: created,
    });
  } catch (e) {
    res.status(404).send(e.message);
  }
};

const updateProductController = async (req, res) => {
  try {
    const { id } = req.params;
    const data = {
      ...req.body,
    };
    if (req.file) {
      data.image = req.file.filename;
    }
    const update = await updateProduct(id, data);
    res.status(200).json({
      msg: "product updated successfuly",
      data: update,
    });
  } catch (e) {
    res.status(400).send(e.message);
  }
};

const deleteProductController = async (req, res) => {
  try {
    const { id } = req.params;
    const del = await deleteProduct(id);
    res.status(200).send("user deleted successfuly");
  } catch (e) {
    res.status(500).send(e.message);
  }
};

const getProductByCategoryController = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const category = await getProductByCategory(categoryId);
    res.status(200).json({
      data: category,
    });
  } catch (e) {
    res.status(500).send(e.message);
  }
};


const getProductByNameController = async (req, res) => {
  try {
    const { name } = req.query;
    const namepro = await getProductByName(name);
    res.status(200).json({
      data: namepro,
    });
  } catch (e) {
    res.status(500).send(e.message);
  }
};
const getProductByPriceController = async (req, res) => {
  try {
    const { min, max } = req.query;
    const price = await getProductByPrice(min, max);
    res.status(200).json({
      data: price,
    });
  } catch (e) {
    res.status(500).send(e.message);
  }
};

module.exports = {
  getAllProductController,
  getProductByPriceController,
  getProductByNameController,
  getProductByCategoryController,
  deleteProductController,
  updateProductController,
  createProductController,
};
