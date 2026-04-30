const express=require('express')
const app=express();
const path = require('path');

// app.get('/my',(req,res)=>{
//     //console.log(req);
//     res.send("hello world, How are you,Sneha this side");
// })

// app.get('/greetings',(req,res)=>{
//     res.send("hello,good day SNEHA!")
// })

// app.get('/about',(req,res)=>{
//     res.send("practicing the get command ,req and res")
// })

// //Params 
// app.get('/greet/:name',(req,res)=>{
//     console.log(req.params);
//     res.send(`aur kya haal chaal ? ${req.params.name}`);
// })

// //query parameters /bye/name=sneha/city=delhi
// app.get('/bye',(req,res)=>{
//     //console.log(req.query);
//     res.send(`chalo baad me milte h? ${req.query.name} from ${req.query.city}`);
// });


//to link the html fle
// app.get('/home',(req,res)=>{
//     res.sendFile(path.join(__dirname,'index.html'));
// })
// app.get('script.js',(req,res)=>{
//     res.sendFile(path.join(__dirname,'script.js'));
// })
// app.get('style.css',(req,res)=>{
//     res.sendFile(path.join(__dirname,'style.css'));
// })
//this is very long process to add the file one by one so we also have a alternate method


//so we can make a folder in which we can add all the files and directly use that folder
let publicpath=path.join(__dirname,"public");
app.use(express.static(publicpath));

app.listen(3000,()=>{
    console.log("Server running at http://localhost:3000");
}); //3000-port number (1024<p>16000)
