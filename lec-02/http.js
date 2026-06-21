let http = require("http");
// console.log(http);

let server = http.createServer((req, res) => {
    console.log("service is running.....");
    // console.log(req);
    console.log(res);
    
    
    res.end("insta home page");
})
server.listen(3000, (err)=>{
    if(err){
        console.log(err);
    }
    console.log("server is running");
    
}); //takes a callback if this port crashes