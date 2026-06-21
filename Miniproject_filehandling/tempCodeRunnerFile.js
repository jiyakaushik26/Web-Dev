jimp.read('img.jpeg', (err,image)=>{
    if(err) throw err;
    image 
    .resize(256,256)
    .quality(60)
    .greyscale()
    .write('image234.jpeg')
    
});