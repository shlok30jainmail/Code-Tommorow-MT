import Category from "../../models/categoryModel.js";
import Service from "../../models/serviceModel.js";


export const addCategory = async (req, res) => {
  const { categoryName } = req.body;
  try {
    if (!categoryName) {
      return res.status(400).json({
        success: false,
        message: "categoryName is required !",
      });
    }

    const category = new Category({
      categoryName,
    });

    await category.save();
    res.status(201).json({
      success: true,
      message: "Category Created Successfully.",
      data: category,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all categories
export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find();
    return res.status(200).json({
      success: true,
      message: "Fetched All Category Successfully",
      data: categories,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update a category
export const updateCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const { categoryName } = req.body;

    const category = await Category.findById(categoryId);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    if (categoryName) category.categoryName = categoryName;

    await category.save();
    return res.status(200).json({
      success: true,
      message: "Category Updated Successfully",
      data: category,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Remove a category 
export const removeCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    if (!categoryId) {
      return res.status(400).json({
        success: false,
        message: "Category id is required !",
      });
    }

    const category = await Category.findById(categoryId);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    // Check if category has any active services
    const services = await Service.find({ categoryId, disable: false });
    if (services.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Cannot delete category with active services",
      });
    }

    await Category.findByIdAndDelete(categoryId);
    return res.json({
      success: true,
      message: "Category removed successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
