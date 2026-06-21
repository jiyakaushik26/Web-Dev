let express=require('express')  ;
let app=express();6
let port=3000;;

app.get('/', (req,res)=>{
    console.log("a user is on home page....");  //backend ke terminal pr
    res.end("data sent successfully ") //yeh browser pr show hoga

})
//-------------yeh backend '/' pr serve hoga aur '/about' pr serve hoga--------->
app.get('/about', (req,res)=>{
   res.end ("about page");
    
})

app.get("*", (req,res)=>{
    res.send("get request mei path galat hai")
})

app.all('/about', (req,res)=>{
    console.log("hii jiya");
    res.end('error page')
    
})

app.all("*", (req,res)=>{
    console.log("universal http and universal ");
    res.send("404 error page")
})

app.listen(port, (err)=>{
    if(err){
        throw err;
    }
    console.log(`app is running on ${port}`);A
    
})