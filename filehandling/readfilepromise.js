const {readFile}= require('fs/promises');

readFile(
    "hello.txt",
    {
        encoding: 'utf-8'
    },

).then(()=>{
    console.log("file handles successfully");
    
}).catch((err)=>{
    console.log(err);
    
})

//using async-await
// const {readFile}= require('fs/promises');
// async function readData() {
//     let data= await readFile('hello.txt'); //name of file is passed
//     console.log(data); //buffer
//     console.log(data.toString()); 
// }
// readData();