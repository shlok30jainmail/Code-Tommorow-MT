import Service from "../../models/serviceModel.js";
import ServicePrice from "../../models/servicePriceModel.js";



// Get price details for a service
export const getServicePrice = async (req, res) => {
  try {
    const { serviceId } = req.params;

    const servicePrice = await ServicePrice.find({ serviceId });
    if (!servicePrice || servicePrice.length === 0) {
      return res.status(404).json({ error: "Price not found for this service" });
    }

    res.json(servicePrice);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Add a new price option for a service
export const addServicePrice = async (req, res) => {
  try {
    const { serviceId } = req.params;
    const { duration, price, type } = req.body;

    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({ error: "Service not found" });
    }

    const servicePrice = new ServicePrice({
      serviceId,
      duration,
      price,
      type,
    });

    await servicePrice.save();

    // Update service with new price reference
    service.Price = servicePrice._id;
    await service.save();

    res.status(201).json(servicePrice);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update a specific price option
export const updateServicePrice = async (req, res) => {
  try {
    const { serviceId, priceId } = req.params;
    const { duration, price, type } = req.body;

    const servicePrice = await ServicePrice.findOne({ _id: priceId, serviceId });
    if (!servicePrice) {
      return res.status(404).json({ error: "Price not found" });
    }

    if (duration) servicePrice.duration = duration;
    if (price !== undefined) servicePrice.price = price;
    if (type) servicePrice.type = type;

    await servicePrice.save();
    res.json(servicePrice);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Remove a specific price option
export const removeServicePrice = async (req, res) => {
  try {
    const { serviceId, priceId } = req.params;

    const servicePrice = await ServicePrice.findOne({ _id: priceId, serviceId });
    if (!servicePrice) {
      return res.status(404).json({ error: "Price not found" });
    }

    await ServicePrice.findByIdAndDelete(priceId);

    // Update service to remove price reference
    const service = await Service.findById(serviceId);
    if (service && service.Price.equals(priceId)) {
      service.Price = undefined;
      await service.save();
    }

    res.json({ message: "Price option removed successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};