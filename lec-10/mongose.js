const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.set("view engine", "ejs");
//connected at specific database
//mongodb://127.0.0.1:27017/collegedb-> string hai jisse mongodb connect kr rha hai
    mongoose.connect("mongodb://127.0.0.1:27017/collegedb") //promise
    .then(() => console.log("DB Connected"))
    .catch(err => console.log(err));

   const studentSchema=new mongoose.Schema({ //it will yake an object
    name: "string",
    age: Number,
    course: "string"
   })
    
   
   //model
   const student=mongoose.model("student", studentSchema);
    app.get("/", async (req, res) => {
        //async task
        let allstudents= await student.find(); //async data, by find you can read the data
        //allstudent database ke saath connect hai
        console.log(allstudents);
        
        let obj={
            "name": "jiya",
            "age": 19
        };
    // res.send(allstudents);
   allstudents = allstudents.filter(element => {
    return element.age >= 20;
});
    res.render("students.ejs", {allstudents});
    }) //yeh tbb chlega jb req aayegi home page pr mtlb jab req bhejoge localohost3000 pr

    app.listen(3000, () => {
    console.log("server is running on port 3000")
    })
