//synchronous file
const fs= require ("fs");
fs.readFile("./first.txt","utf-8",(err,data)=>{
  console.log(data);
})
