import mongoose from "mongoose";
import { createAdminByDefualt } from "../models/userModel.js";

export const connectDB = async()=>{
    try{
     await mongoose.connect(process.env.DATABASE_URL)
     console.log("Database Connected Successfully");
     createAdminByDefualt();

    }catch(error){
     console.log("Error in database connection")
    }
}