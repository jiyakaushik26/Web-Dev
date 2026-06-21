const fs=require('fs');
// console.log(fs);

//sync reading file
// let result= fs.readFileSync('file.txt', "utf-8");
// console.log(result);

//async reading file
fs.readFile("file.txt", "utf-8",(err,data)=>{
    if(err){
        throw error;
    }
    else{
        console.log(data);
        
    }
})

console.log("hello2");
