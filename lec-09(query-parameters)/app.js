const express=require('express')
const app=express()

app.get('/', (req,res)=>{
    res.json({
        "name":"jiya", 
        "college":"mirai school of technology"
    })
})

app.get("/result/:year/:roll", (req,res)=>{
    console.log(req.params); //req.param is an object
    console.log(req.params.roll);
    // res.end("fail hai bhai")
    res.send(`fail ho gya ${req.params.roll}`)
})

app.get("/search", (req,res)=>{
    console.log(req.query);
    res.end("data found in db");
})
app.listen(3000, (req,res)=>{
    console.log("server is running at 3000");
})