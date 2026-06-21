const fs= require('fs');
let file= fs.readFileSync('img.jpeg',
    {
        encoding: 'base64'
    },
    (err,data)=>{
        if(err) return console.log(err);
        console.log(data);
    }
)

let str=fs.writeFileSync('img.txt', file);
str=fs.readFileSync('img.txt', {
    encoding: 'utf-8'
});
let buffer=Buffer.from(str, 'base64');
console.log(buffer);
fs.writeFileSync('img_restored.png', buffer);