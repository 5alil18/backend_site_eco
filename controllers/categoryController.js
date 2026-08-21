const { json } = require("express");
const {
  getAllCategory,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
} = require("../services/categoryService");

const getAllCategoryController = async (req, res) => {
  try {
    const category = await getAllCategory();
    res.status(200).json({
      msg: "all category",
      data: category,
    });
  } catch (e) {
    res.status(500).send(e.message);
  }
};

const getCategoryByIdController = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await getCategoryById(id);
    res.status(200).json({
      success: true,
      data: category,
    });
  } catch (e) {
    res.status(500).send(e.message);
  }
};

const createCategoryController = async (req, res) => {
  try {
    const create = await createCategory(req.body);
    res.status(201).json({
      msg: "category created successfuly",
      data: create,
    });
  } catch (e) {
    res.status(400).send(e.message);
  }
};

const updateCategoryController = async (req, res) => {
  try {
    const { id } = req.params;
    const update = await updateCategory(id, req.body);
    res.status(200).json({
      msg: "category updated successfuly",
      data: update,
    });
  } catch (e) {
    res.status(400).send(e.message);
  }
};

const deleteCategoryController = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await deleteCategory(id);
    res.status(200).json({
      msg: "category deleted successfuly",
      data: deleted,
    });
  } catch (e) {
    res.status(400).send(e.message);
  }
};

module.exports = {
    getAllCategoryController,
    getCategoryByIdController,
    createCategoryController,
    updateCategoryController,
    deleteCategoryController
}
