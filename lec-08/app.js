const express=require("express");
const app=express();
let jiya={
    'name': "jiya", 
    'rollno': 41,
    "age": 19
};
let color="red";
let flag=5;

app.set("view engine", "ejs")
app.get("/jiya", (req, res)=>{
    console.log(req.url);
    console.log(req.query);
    console.log(req.params);
    
    res.send("HOME PAGE") 
    
    // res.render("users", {jiya,color, flag});   //yahan user is the name of ejs file
});

app.listen(3000, ()=>{
    console.log("server is running ");
})