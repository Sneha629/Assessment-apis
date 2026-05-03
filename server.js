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


//application level 
app.use((req,res,next)=>{
    console.log("tum ek application level middleware ho hr bar chaloge")
    next();
})

//built in middleware ->for reading json data
app.use(express.json());

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "bathlasneha94@gmail.com",
        pass: "wyqx wyre shfr kcdd"
    }
});



app.post('/signup', async (req, res) => {
    try {
        const user2 = new User(req.body);
         user2.password=await bcrypt.hash(user2.password,2);
         const saveUser = await user2.save();
        const otp = Math.floor(Math.random() * 1000000);
        await transporter.sendMail({
            from: "bathlasneha94@gmail.com",
            to: user2.email,
            subject: "OTP Verification",
            text: `Your OTP is ${otp}`
    });
        console.log(saveUser);

        return res.status(201).json({
            message: "User created successfully",
            data: saveUser
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "error occured" });
    }
});






//login
app.post("/login",async(req,res)=>{
    try{
        const{email,password}=req.body;
        const user2=await User.findOne({email});
        if(!user2){
            return res.status(400).json({maessage:"user not found"})
        }
       const status = await bcrypt.compare(password, user2.password);

       const token=await jwt.sign(
        {id:user2._id,
            role:user2.role
         },
        "sneha123",
        {expiresIn:"1h"}
       )

       console.log(token);

        console.log(status);
       // console.log(user);
    //    const result= password===user2.password;
       if(!status){
        return res.status(400).json({message:"password galat h"})
       }
       return res.status(200).json({message:"User logged in Succesfully",token})
        // return res.status(200).json({message:"user fetched sucessfully"})
    }catch(err){
            console.log(err);
            return res.status(500).json({mesaage:"An error occured",err});
        }  
    
})

//route level middleware
const check=((req,res,next)=>{
    console.log("I am route level middleware")
    next();
})

//middleware=to check is user logedin or not
const auth=(req,res,next)=>{
    const token=req.headers.authorization?.split(" ")[1];
    if(!token){
        return res.status(401).json({message:"token de de bhai"});
    }
    try{
        const decoded=jwt.verify(token,"sneha123");
        req.user=decoded;
        next();
    }
    catch(err){
       return res.status(400).json("Invalid Token");
    }

    // console.log("you are authenticated user");
    // next();
}

//Middleware to check the role of user
const rollcheck=(...roles)=>{
    return(req,res,next)=>{
        console.log(req.user);
    const userRole=req.user.role;

    if(!roles.includes(userRole)){
        return res.status(403).json({message:"Access Denied"});
    }
    next();
    }
    

}

app.get("/get_profile",auth,rollcheck("student"),async(req,res)=>{
    try{
      const id = req.user.id;
       const result = await User.findById(id);
       return res.status(200).json(result);
    }
    catch(err){
        console.log(err)
        return  res.status(401).json({message:"error occured",err})
    }
})




//update profile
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
    console.log(`example app listen on port ${port}`)
})

//authentication- kya user hmare database me present h ya ni
//authorization- jisko jo task dia h vo vhi perform kre ga
//token-jwt.sign()-for generating token-its stateless 
// part of jwt=>1-header 2-payload 3-signature
//request---->middleware---->resposnse
//agar req aur response 
//1-application level middleware=>vo middleware jinko hm hr ek request pe run krna chahte h
//2-route level middlelevel=> jinko hum ek specific route pe chlae ge
    //3-builtin middleware
//4 thirdparty middleware  1-jsonwebtoken  2-cors
//cloudinary-it is a thirdparty library ans used to store image and vdos in the cloud
//cloudinary ko krne ke lie multer ka use hota h