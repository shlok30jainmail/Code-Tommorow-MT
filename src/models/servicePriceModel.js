import mongoose from "mongoose";

const servicePriceSchema = mongoose.Schema({
     serviceId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Service"
     },
     duration:{
        type:String,
        trim:true
     },
     price:{
      type:Number,
      default:0
     },
     type:{
        type:String,
        enum:["Hourly", "Weekly", "Monthly"]
     }
},
{timestamps:true}
);

const servicePrice = mongoose.model("servicePrice", servicePriceSchema);
export default servicePrice;