    import  jwt  from "jsonwebtoken";
    import User from "../models/user_model.js";

  export const  generateTokenAndSaveInCookies=async (userId,res)=>{
    //  console.log("token genereted");
    const token=jwt.sign({userId},process.env.jwt_SECRET_KEY,{
        expiresIn:"10d"
    });
    res.cookie("jwt", token,{
       httpOnly:true,
       secure:false,
       sameSite:"lax",
       path:"/"
    });
    await User.findByIdAndUpdate(userId,{token});
    return token
  }
