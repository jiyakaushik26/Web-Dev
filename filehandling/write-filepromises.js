const {writeFile} = require('fs/promises');
let data="we are here!!";


let write= writeFile(
    'hello.txt',
    data,
    {
        encoding: 'utf-8',
        flag: 'w' //w for write
    },
)
write.then(()=>{
    console.log("file handled successfully");
    
}).catch((err)=>{
    console.log("error", err.message);
    
})