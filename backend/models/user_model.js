import  Mongoose  from "mongoose";

const userSchema=new  Mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
        select:false
    },
    token:{
        type:String,
    }

});

const User=Mongoose.model("User",userSchema);
export default User;