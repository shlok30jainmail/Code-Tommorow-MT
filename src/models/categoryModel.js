import mongoose from "mongoose";

const categorySchema = mongoose.Schema({
    categoryName:{
        type:String,
        trim:true
    },
    disable:{
        type:Boolean,
        default:false
    }

},
{timestamps:true}
);

const Category = mongoose.model("Category", categorySchema);
export default Category;