import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = mongoose.Schema({
name:{
   type:String,
   trim:true
},
email:{
    type:String,
    trim:true
},

password:{
    type:String,
    trim:true
},
number:{
    type:Number
},

userType:{
    type:String,
    enum:["USER", "ADMIN"],
    default:"USER"
}
},

{timestamps:true}
);

const User = mongoose.model("User", userSchema);

export default User;

export const createAdminByDefualt = async()=>{
const count =  await User.countDocuments({userType:"ADMIN"});
const password = "Admin123!@#";
const hashPassword = await bcrypt.hash(password, 10);
if(count ==0){
    await User.create({
        name:"ADMIN JI",
        email:"admin@codesfortomorrow.com",
        password:hashPassword,
        userType:"ADMIN"

    })
    console.log("ADMIN created by default");
}else{
    console.log("ADMIN Already exists")
}
}