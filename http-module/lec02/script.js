const express=require("express") //import express from node modules
const app= express()//app is an object
const PORT=4000;

//it is a middleware to convert the encrypted data in body back to json
app.use(express.json())


//query params
app.get("/search", (req,res)=>{
    const query= req.query; //saari req iss query ke andr hai
    console.log(query);
    res.send("query received", query)
    
})

app.get("/user/:id/data", (req,res)=>{ //":"-->to create params->always use colon
    //a colon (:) is used as a syntax marker to define dynamic route parameter
    const params=req.params;
    console.log(params);
    res.send("params resolved", params);
    
})

app.post("/user/create", (req,res)=>{
    const body=req.body;
    console.log(body);
    res.json({message: "body received",data: body});
    // res.send("body received", body); //Using a POST request with a body is the standard method 
        //for sending data to a server to create or update resources
     //POST: Used for higher security requests 
})


//start server port-->mapping of process in system
app.listen(PORT,()=>{
    console.log("server is started", `http://localhost:${PORT}`);
})