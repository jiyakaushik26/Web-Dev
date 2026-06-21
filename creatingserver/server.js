const http=require('http');
const port=8080;
const server=http.createServer((res,req)=>{
    console.log(req.url);
})

server.listen(port,(err)=>{
   if(err){
    console.log(err);
    return;
   }
   console.log("server started at", port);
   
})