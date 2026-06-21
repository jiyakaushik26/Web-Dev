const express=require("express");
const app=express();
const port=3000;
const log=require("./middleware/log.js");
const gold=require("./middleware/gold.js")
const connectdb=require("./config/db.js")
const groute=require("./routes/gigRouter.js")
connectdb();
app.use(express.static("public"));

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(log); //runs for every requst as there isn't any route mentioned so as a middleware it will run for every req
app.use("/gold",gold) //runs ffor only req that starts with "/gold"
app.use("/", groute); //For every request whose path starts with /, pass it to groute


app.listen(port,()=>{
    console.log("server is running at 3000");
    
})