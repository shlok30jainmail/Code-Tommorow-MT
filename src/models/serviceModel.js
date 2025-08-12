import mongoose from "mongoose";

const serviceSchema = mongoose.Schema(
  {
    serviceName: {
      type: String,
      trim: true,
    },
    serviceType: {
      type: String,
      enum:["NORMAL", "VIP"],
      default:"NORMAL"
    },

    categoryId:{
      type:mongoose.Schema.Types.ObjectId,
      ref:"Category"
    },

    Price:{
      type:mongoose.Schema.Types.ObjectId,
      ref:"servicePrice"
    },

    disable: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const Service = mongoose.model("Service", serviceSchema);
export default Service;
