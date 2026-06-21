const fs = require('fs');
fs.writeFile("./test.txt", "hello", (err)=>{});

const {writeFile}= require('fs');
let data="we are here!!"; //on writing or w it overwrites the data but doesn't update
writeFile(
    'hello.txt',
    data,
    {
        encoding: 'utf-8',
        flag: 'w' //w for write
    },
    (err)=>{
      if (err) return  console.log("error");
        console.log("file handled successfully");
        
    }
)

let data1="someotherdata"; 

writeFile(
    'hello.txt', //it means in hello.txt append the data1 text so now it won't ovwewritw it
    data1,
    {
        encoding: 'utf-8',
        flag: 'a' //a for append
    },
    (err)=>{
      if (err) return  console.log("error");
        console.log("file handled successfully");
        
    }
)