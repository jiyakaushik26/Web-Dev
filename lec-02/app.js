
// --------------------import-export in common js----------------------->

// storing it in a variable as the function add returns a value 
// it doesn't console log so that returned value needs to be stored somewhere

let result=require("./calculator.js");
console.log(result);

let a= result.add(2,3);
console.log(a);


//------------another way of import export in esm-------------->
// import {add, subtract} from "./calculator.js"
// // console.log(calculator);
// console.log(add);

// let a=add(2,3);
// console.log(a);
