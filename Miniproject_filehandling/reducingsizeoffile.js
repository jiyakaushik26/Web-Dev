// const fs= require('fs');
// const {Jimp}=require('jimp');
// let file= fs.readFileSync('img.jpeg',
//     {
//         encoding: 'base64'
//     }
// )

// let str=fs.writeFileSync('img.txt', file);
// str=fs.readFileSync('img.txt', {
//     encoding: 'utf-8'
// });
// let buffer=Buffer.from(str, 'base64');
// console.log("Buffer size:", buffer.length);
// fs.writeFileSync('img_restored.png', buffer);

// Jimp.read('img.jpeg')
//   .then(image => {
//       return image
//           .resize(256,256)
//           .quality(60)
//           .greyscale()
//           .writeAsync('image234.jpeg');
//   })
//   .catch(err => console.log(err));

const fs = require('fs');
const { Jimp } = require('jimp');

let file = fs.readFileSync('img.jpeg', { encoding: 'base64' });
fs.writeFileSync('img.txt', file);

let str = fs.readFileSync('img.txt', 'utf-8');
let buffer = Buffer.from(str, 'base64');

fs.writeFileSync('img_restored.png', buffer);

console.log("Image restored successfully ✔");

Jimp.read('img.jpeg')
  .then(image => {
      return image
          .resize(256,256)
          .quality(60)
          .greyscale()
          .write('image234.jpeg');
  })
  .then(() => console.log("Image processed successfully ✔"))
  .catch(err => console.log(err));