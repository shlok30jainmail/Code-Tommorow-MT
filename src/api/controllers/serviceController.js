import Category from "../../models/categoryModel.js";
import Service from "../../models/serviceModel.js";
import ServicePrice from "../../models/servicePriceModel.js";

// Add a new service to a category
export const addService = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const { serviceName, serviceType, price } = req.body;

    // Validate category exists
    const category = await Category.findById(categoryId);
    if (!category) {
      return res.status(404).json({
        success:false,
        message: "Category not found" });
    }

    const service = new Service({
      serviceName,
      serviceType,
      categoryId,
    });

    await service.save();

    // Create price entry if provided
    if (price) {
      const servicePrice = new ServicePrice({
        serviceId: service._id,
        ...price,
      });
      await servicePrice.save();
      service.Price = servicePrice._id;
      await service.save();
    }

    res.status(201).json(
        {
            success:true,
            message:"Service Created Successfully",
            data:service
        });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });  }
};

// Get all services in a category
export const getServices = async (req, res) => {
  try {
    const { categoryId } = req.params;

    const services = await Service.find({
      categoryId,
      disable: false,
    }).populate("Price");

    return res.status(200).json({
        success:true,
        message:"Fetched All Services Successfully",
        data:services});
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });  }
};

// Update a service
export const updateService = async (req, res) => {
  try {
    const { categoryId, serviceId } = req.params;
    const { serviceName, serviceType, price, disable } = req.body;

    // Find and validate service
    const service = await Service.findOne({
      _id: serviceId,
      categoryId,
    });

    if (!service) {
      return res.status(404).json({ error: "Service not found" });
    }

    // Update service fields
    if (serviceName) service.serviceName = serviceName;
    if (serviceType) service.serviceType = serviceType;
    if (disable !== undefined) service.disable = disable;

    // Update or create price
    if (price) {
      if (service.Price) {
        await ServicePrice.findByIdAndUpdate(service.Price, price);
      } else {
        const servicePrice = new ServicePrice({
          serviceId,
          ...price,
        });
        await servicePrice.save();
        service.Price = servicePrice._id;
      }
    }

    await service.save();
    const updatedService = await Service.findById(serviceId).populate("Price");
    res.json(updatedService);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });  }
};

// Remove a service
export const removeService = async (req, res) => {
  try {
    const { categoryId, serviceId } = req.params;

    const service = await Service.findOne({
      _id: serviceId,
      categoryId,
    });

    if (!service) {
      return res.status(404).json({ error: "Service not found" });
    }

    // Delete associated price
    if (service.Price) {
      await ServicePrice.findByIdAndDelete(service.Price);
    }

    // Soft delete service
    service.disable = true;
    await service.save();

    res.json({ message: "Service removed successfully" });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });  }
};