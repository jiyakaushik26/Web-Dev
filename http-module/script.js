const express=require("express") //import express from node modules
const app= express()//app is an object
const PORT=4000;

//middleware--> to run for every/specific api

// app.use("/", (req, res)=>{
//     console.log("middleware");
//     //req will get stuck as we haven't send it to next function/middlewre
// })

//this will run for every api whose path starts with-> "/""
app.use("/", (req, res,next)=>{
    console.log("middleware");
    next();

})

//this will run for every api
app.use( (req, res,next)=>{
    console.log("middleware");
    next();

})
//next-> to pass the control to next middleware
//get,post,patch,put,del-->are also middleware 


//req(type/method, url/path)
// '/'-> home routee
//req-> request for data by client and req has client's information
//res-> request handle krne ke baad response bhejna hai, send response to user
//req can have only one response
//browser can only get request

app.get("/", (req,res)=>{ //req will come before res everytime (position matters)
console.log(req);
console.log("hello");
console.log("hello1");

res.send("hello, server is live and method is get") //method to send response
})

app.get("second/", (req,res)=>{ //req will come before res everytime (position matters)
console.log(req);
console.log("hello");
res.send("hello, server is live and second method is get") 
})



app.post("/", (req,res)=>{
console.log(req);
res.send("hello, server is live and method is post")
})

app.put("/", (req,res)=>{
console.log(req);
res.send("hello, server is live and method is put")
})

app.patch("/", (req,res)=>{
console.log(req);
res.send("hello, server is live and method is patch")
})

app.delete("/", (req,res)=>{
console.log(req);
res.send("hello, server is live and method is delete")
})

//port-mapping of process in system
//app.listen->start the server
app.listen(PORT,()=>{
    console.log("server is started", `http://localhost:${PORT}`);
})

