const express = require("express");
const mongoose = require("mongoose");
const app = express();
const port = 5000;
const bcrypt=require("bcrypt");
const User = require("./Models/user.js");
const nodemailer=require("nodemailer")
const jwt = require("jsonwebtoken")
const {uploadImage} = require("./multerconfig");


mongoose.connect("mongodb+srv://bathlasneha94_db_user:smY5xu0TgCpgjNFH@cluster0.wahme1k.mongodb.net/?appName=Cluster0")
.then(() => {
    console.log("connected");
})
.catch((err) => {
    console.log("error occured");
});

app.use(express.json());
app.use(express.urlencoded({extended:true}));


// Authentication APIs

app.post("/signup", async(req,res)=>{
    try{
        const {name,email,password,role}= req.body;
        if(!name || !email || !password|| !role){
            return res.status(400).json({message:"All fields are required"});
        }
        const existuser=await User.findOne({email});
        if(existuser){
            return res.status(400).json({message:"user already exist"});
        }
        const hashedPassword= await bcrypt.hash(password,10);

        
        const user= new User({
            name,
            email,
            password:hashedPassword,
            role
        });
        const saveuser=await user.save();
        return res.status(201).json({message:"user created successfully",data:saveuser});

    }
    catch(err){
        console.log(err);
        return res.status(500).json({message:"error occured",err});
    }
})


app.post("/login",async(req,res)=>{
    try{
        const {email,password}=req.body;
        const user2=await User.findOne({email});
        if(!user2){
            return res.status(400).json({message:"invalid "})
        }
        const ismatch=await bcrypt.compare(password,user2.password);
    //    if(!ismatch){
    //     return res.status(400).json({message:"invalid"});
    //    }


       const token= jwt.sign(
               {id:user2._id,
                   role:user2.role
                },
               "sneha123",
               {expiresIn:"1h"}
              )
       if(!ismatch){
        return res.status(400).json({message:"password galat h"})
       }
       return res.status(200).json({message:"User logged in Succesfully",token})
        
    }
    catch(err){
        console.log(err);
        return res.status(500).json({message:"error occured",err});
    }
});

//middleware for checking that user loged in or not by verifying jwt token
const auth=(req,res,next)=>{
    const authheader=req.headers.authorization;
    if(!authheader){
        return res.status(401).json({message:"Unauthorized"});
    }

    const token=authheader.split(" ")[1];
    if(!token){
        return res.status(401).json({message:"Unauthorized"});
    }
    try{
        const decoded=jwt.verify(token,"sneha123");
        req.user=decoded;
        next();
    }
    catch(err){
        console.log(err);
        return res.status(401).json({message:"Invalid token"});
}
}


//api to get the user using jwt token if token is valid then user can access this api otherwise not
app.get("/user_profile",auth,async(req,res)=>{
     res.json({message:"Protected route",user:req.user});
})

//User Managment API

//middleware to check the role of the user if user is admin then only he can access this api otherwise not
const checkRole=(...roles)=>{
    return(req,res,next)=>{
        const userRole=req.user.role;
        if(!roles.includes(userRole)){
            return res.status(403).json({message:"Forbidden: Insufficient permissions"});
        }
        next();
    }
}

//this api is used to fetch all the data from the database and it is protected route which means only loged in user can access this api
app.get("/users",auth, checkRole("admin"),async(req,res)=>{
    try{
        const users=await User.find();
        return res.status(200).json({message:"users fetched successfully",data:users});
        }
        catch(err){
            console.log(err);
            return res.status(500).json({message:"error occured",err});
        }
})

app.get("/dashboard", auth, checkRole("admin"), async (req, res) => {
    try {
        return res.status(200).json({
            message: "Welcome Teacher/Admin Dashboard"
        });
    } catch (err) {
        return res.status(500).json({
            message: "error occured"
        });
    }
});

app.patch("/update_profile/",auth,async(req,res)=>{
    try{
       //const{id}=req.params;
       const userid=req.User.id;
       const updateuser=await User.findByIdAndUpdate(
        userid,
        req.body,
        {new:true}
       )

       if(!updateuser){
         return res.status(404).json({ message: "User not found" });
       }
       return res.status(200).json({message:"Profile Updates Successfully",data:updateuser})
    }
    catch(err){
        console.log(err);
        return res.status(401).json({message:"error occured00",err });
    }
})

//api to delet the login user from the database and it is protected route which means only loged in user can access this api and user can delete only his account not other account
app.delete("/me", auth, async (req, res) => {
    try {
        const userId = req.user.id; // token se id nikali

        const user = await User.findByIdAndDelete(userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            message: "Account deleted successfully"
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
});

//cloudinary;- api for  upload the profile picture 
app.post("/upload_profile",auth, uploadImage.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }
       const userId = req.user.id; 
    const imageUrl = req.file.path || req.file.url || "";

    const user = await User.findByIdAndUpdate(
      userId,
      { profilePic: imageUrl },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      message: "File uploaded successfully",
      data: user,
      file: req.file
    });
  } catch (err) {
    return res.status(500).json({ message: "error occured", err });
  }
});




app.listen(port,()=>{
    console.log(`server running at http://localhost:${port}`);
})