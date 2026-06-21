const express=require("express");
const mongoose=require("mongoose");

const app=express();
app.use(express.json());
app.use(express.urlencoded({extended: true}))

app.set("view engine", "ejs");

mongoose.connect("mongodb+srv://jiyakaushik:jiyakaushik@cluster0.icd5axv.mongodb.net/?appName=Cluster0")
.then(()=>console.log("DB connected")).catch((err)=>console.log(err))

const todoschema= new mongoose.Schema({
    task:{
        type: String,
        required:true,
        minlength: 1
    }
})

const todo=mongoose.model("todos", todoschema)
app.get("/", async (req,res)=>{
let task=await todo.find(); //model.find
//task is sent to ejs file by express
//The variable name in->{} in res.render() and the variable name in EJS must match exactly.
console.log(task);

res.render("todo.ejs", {task})
})

app.get("/enterdata", (req, res) => {
    res.render("enter.ejs");

});

app.post("/createdata", async(req,res)=>{
    console.log(req.body);
    let data=await todo.create(req.body)
    console.log(data);
    res.send("data saved")
})

app.listen(3000, ()=>{
console.log("server is running at port 3000");

})