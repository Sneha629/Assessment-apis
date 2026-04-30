1-to initialize the project using 
:-npm init -y
it will create package.json, that will conclude all the dependies,jinpar mera project depend krta h

2-How to install exepress js 
:-npm i express
:-it will instal all the code that is needed for the express in the node modules.

3-How to build a server?
server is like a computer which run continuously and respond to the browser if any request will come.
const express=require('express')
conat app=express();

4-port
:-port is just like address,it is fix and it is just like a loop when it will get request then it will respond and listen to the request

5-localhost or (127.0.0.1)-means the personal compueter ka IP address

6-function of app.get
:-aap.get(path,callback)
yha par jo path hoga uske match hone par callback function chle ga
callback=(req,res=>{
    console.log(req);
})

7-then req jane ke baad vo hme response dega
:-res.send();

8-on changing a single character in a file we have to run the server again
:-close the server=ctrl+c;
:-start the server=node app.js;

9- bar bar server ko run na krna pde isliye hmare pas ek package h
:-nodemon app.js

10-to send data using the get request we have two method:-
1-Params-Route params are part of the URL and are defined using a colon (:).
2-query parameter(in the form of key value pair)

11-how to add the html file in the expres js
and also we add multiple file in the express by usnig th syntax which we have to learn
let publicpath=path.join(__dirname,"public");
app.use(express.static(publicpath));

12-path_join 
it will join the two different path
ex-path.join(:c//sneha/forward);

13-render-means page ke upper kisi bhi chiz ko show krna
