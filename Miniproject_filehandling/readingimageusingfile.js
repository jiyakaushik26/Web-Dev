//asynchronous
const fs= require('fs'); //access fs first

fs.readFile(
    'img.jpeg',
    {
        encoding: 'base64'
    },
    (err,data)=>{
        if(err) return console.log(err);
        console.log(data);
        
    }
)

// //synchronous
// let file= fs.readFileSync('img.jpeg');
// console.log(file);  //buffer object
// let str= file.toString('base64'); 

// console.log(str);

