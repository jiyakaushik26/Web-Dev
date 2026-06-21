let data={
    "name":"jiya kaushik",
    age:19
}

console.log(typeof(data));
 data=JSON.stringify(data);
console.log(typeof(data));


data=JSON.parse(data);
console.log(typeof(data));