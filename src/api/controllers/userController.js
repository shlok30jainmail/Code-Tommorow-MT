import User from "../../models/userModel.js";
import bcrypt from "bcryptjs";

const JWT_SECRET = "HAMHAMHAI";

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "email and password are required !",
      });
    }

    const userData = await User.findOne({ email });
    if (!userData) {
      return res.status(404).json({
        success: false,
        message: "User Not Found !",
      });
    }

    const isMatchPass = await bcrypt.compare(password, userData.password);
    if (isMatchPass != true) {
      return res.status(400).json({
        success: false,
        message: "Invalid Password !",
      });
    }

    const token = jwt.sign(userData._id, JWT_SECRET, { expiresIn: "7d" }); // Valid for 7 days
    userData._doc.token = token;

    return res.status(201).json({
      success: true,
      message: "User Login Successfully.",
      data: userData,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const createProfile = async(req,res)=>{
    const {name, email, password, number} = req.body;
    try{
        if(!name || !email || !password || !number){
            return res.status(400).json({
                success:false,
                message:"All Fields are required !"
            })
        }

        const existUser = await User.findOne({email});

        if(existUser){
            return res.status(402).json({
                success:false,
                message:"User Already Exist"
            })
        }

        const data = await User.create({
            name, email, password, number
        });

        return res.status(201).json({
            success:true,
            message:"User Profile Created Successfully.",
            data:data
        })

    }catch(error){
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

export const getProfile = async(req,res)=>{
  const {userId} = req.query;
  try{
    if(!userId){
      return res.status(400).json({
        success:false,
        message:"userId is required !"
      })
    }

    const data = await User.findById(userId);

    if(!data){
      return res.status(404).json({
        success:false,
        message:"User Not Found"
      })
    }

    return res.status(200).json({
      success:true,
      message:"User Profile Fetched Successfully",
      data:data
    })

  }catch(error){
    return res.status(500).json({
      success:falsr,
      message:error.message
    })
  }
}


