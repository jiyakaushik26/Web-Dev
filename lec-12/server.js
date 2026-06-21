const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }))
app.set("view engine", "ejs");


//connected at specific database
//mongodb://127.0.0.1:27017/collegedb-> string hai jisse mongodb connect kr rha hai
// mongoose.connect("mongodb://127.0.0.1:27017/collegedb") //promise used to connect to local host
mongoose.connect("mongodb+srv://jiyakaushik:jiyakaushik@cluster0.icd5axv.mongodb.net/")//used to connect to cloud
    .then(() => console.log("DB Connected"))
    .catch(err => console.log(err));

const studentSchema = new mongoose.Schema({ //it will yake an object
    // name: "string",
    // age: Number,
    // course: "string"

    //constrain based schema--->
    name: {
        type: String,
        required: true,
        minlength: 3
    },
    age: {
        type: Number,
        min: 18,
        required: false
    },
    email: {
        type: String,
        minlength: 4,
        required: true
    },
    ip: {
        type: String,
        required: true,
        unique: true
    }
})

//model
const student = mongoose.model("students", studentSchema);

app.get("/", (req, res) => {
    res.render("home.ejs");
})
const jiya = mongoose.model("jiya", studentSchema);



app.get("/getdata", async (req, res) => {
    //async task
    let allstudents = await student.find();
    age: { $gte: 20 } //async data, by find you can read the data
    //allstudent database ke saath connect hai
    console.log(allstudents);

    let obj = {
        "name": "jiya",
        "age": 19
    };
    // res.send(allstudents);


    res.render("students.ejs", { allstudents });
}) //yeh tbb chlega jb req aayegi home page pr mtlb jab req bhejoge localohost3000 pr


app.get("/update", async (req, res) => {
    let data = await student.updateMany({ name: "Jiya Kaushik" }, { name: "Stuti" })
    // let data= await student.updateOne({name: "Stuti"},{name:"Jiya Kaushik"}) 
    console.log(data);
    res.send("bye....testing route")

})


app.get("/delete", async (req, res) => {
    // let data= await student.deleteMany({name: "Jiya Kaushik"},{name:"Stuti"}) 
    // let data= await student.deleteOne({name: "Stuti"}) 
    let data = await student.deleteMany({ name: "Jiya" })
    console.log(data);
    res.send("bye....testing route")

})


app.get("/delete/:userid", async (req, res) => {
    let deldata = await student.findByIdAndDelete(req.params.userid);
    res.redirect("/getdata");

})


app.get("/edit/:userid", async (req, res) => {
    let data = await student.findById(req.params.userid)
    res.render("edit.ejs", { data })
})

app.post("/update/:userid", async (req, res) => {
    let data = await student.findByIdAndUpdate(req.params.userid, req.body, { new: true });
    res.redirect('/getdata');
})

app.get("/test", async (req, res) => {
    //find()-> gives all the information
    let data = await student.findOne({ name: "Jiya Kaushik" })
    //fineOne gives the fiest and one result whereas using just find-> it gives all the mayching information
    console.log(data);
    res.send("bye....testing route")

})


app.get("/find", async (req, res) => {
    let data = await student.findByIdAndDelete("6a327dc73c90d6191c6a24e9")
    res.send("bye bye")
})


app.get("/insertdata", (req, res) => {
    res.render("forms.ejs");
})


// This is an Express POST route that receives data from a form/request, 
// adds the user's IP address,
//  stores the data in MongoDB using Mongoose, and sends a response.
app.post("/createdata", async (req, res) => {
    req.body.ip = req.ip;
    console.log(req.body);

    let data = await student.create(req.body); //database ke anadr store aur create hogi
    console.log(data);
    res.send("data saved")
})

console.log("Database:", mongoose.connection.name);
app.listen(3000, () => {
    console.log("server is live on the port 3000")
})

