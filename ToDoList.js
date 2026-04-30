const express=require('express')
const app=express();
const path = require('path');

let publicpath=path.join(__dirname,"public");
app.use(express.static(publicpath));

app.get('/',(req,res)=>{
    const {task}=req.query  //destructuring syntax
    res.send(task);
})

app.listen(3000,()=>{
     console.log("sever is port into the browser")
})
