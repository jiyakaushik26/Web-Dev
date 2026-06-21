const express=require("express") //import express from node modules
const app= express()//app is an object
const PORT=4000;

app.use("/user", (req,res,next)=>{
    console.log("user middleware");
    next()
    
})

app.get("/user/profile", (req,res)=>{
    res.send("user data")
})

app.put("/user/id/update", (req,res)=>{
    res.send("user updated")
})

app.delete("/user/id/delete", (req,res)=>{
    res.send("user deleted")
})

//port-mapping of process in system
//app.listen->start the server
app.listen(PORT,()=>{
    console.log("server is started", `http://localhost:${PORT}`);
})

