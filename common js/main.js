console.log("hi running");

let feature=require("./Auth.js") 
console.log(feature);

//iss line 3 ki wjh se auth.js file se uthkr yeh wala code yahan aagya
// let login=true;
// console.log(login);

// function Auth(){
//     console.log("login success");
    
// }

// ismei let jiya="good student"; yeh code nhi import kia tha isliye yeh ni aayi
//auth js se export krke main.js pr require kr lia
//phir console kr dia

//feature has both-> login and auth
//and we need auth func to execute

feature.Auth()
//to execute the auth function

//feature has stored an object with keys login and auth
//to get an obj value-> obj.keys
//so feature.auth()


//object destructoring way to require->

// let {login,Auth}=require("/.Auth.js")
// Auth()