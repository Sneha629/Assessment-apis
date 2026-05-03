const mongoose=require("mongoose");
const schema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        minlength:3,
        maxlength:50
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
    },
    password:{
        type:String,
        required:true,
        minlength:8,

    },
    age:{
        type:Number,
        //required:true,
        min:18
    },
    role:{
        type:String,
        required:true,
        enum:["student","teacher","admin"],
        
       // default:"student"
    },
    address:{
        city:{
            type:String,
           // required:true
        },

        pincode:Number
    },
    profilePic:{
        type:String,
        default:""
    }
},{timestamps:true});
const user=mongoose.model("User",schema);
module.exports=user