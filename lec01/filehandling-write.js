//asynchronous file
const fs =require("fs");

fs.writeFile("./first.txt", "my first write operation", "utf-8", (err)=>{
console.log(err);
})
//synchronous

console.log("sync operation");
fs.writeFileSync("./first.txt", "my first write operation", "utf-8")

