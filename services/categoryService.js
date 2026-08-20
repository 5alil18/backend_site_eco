const category = require("../models/categoryModel");

const getAllCategory = async () => {
  const getCategory = await category.find();
  if (getCategory.length === 0) {
    throw new Error("category not found");
  }
  return getCategory;
};

const getCategoryById = async (id) => {
  const getCategory = await category.findById(id);
  if (!getCategory) {
    throw new Error("category not found");
  }
  return getCategory;
};

const createCategory = async (data) => {
  const existCategory = await category.findOne({
    name: data.name,
  });
  if (existCategory) {
    throw new Error("this category is alerady exist");
  }
  const create = await category.create(data);
  return create;
};

const updateCategory = async (id, data) => {
  const update = await category.findByIdAndDelete(id, data, {
    new: true,
    runValidators: true,
  });
  if (!update) {
    throw new Error("category dont exist");
  }
  return update;
};

const deleteCategory = async (id) => {
  const deleted = await category.findByIdAndDelete(id);
  if (!deleted) {
    throw new Error("category dont exist");
  }
  return deleted;
};

module.exports = {
  getAllCategory,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};
