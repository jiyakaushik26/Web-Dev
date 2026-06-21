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

fs.writeFileSync('img.txt', file);