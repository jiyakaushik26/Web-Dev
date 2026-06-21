//setup express
//public folder serve krna hai index.html(form)
//post route bnana hai/ register par data aayega
//req.body-> append krna hai data.json ke andar

const express = require("express");
const app = express();
const fs = require("fs");

const port = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static("public"));

app.get("/", (req, res) => {
    res.send("home page route...");
});

app.post("/", (req, res) => {
    const c_data = req.ip;

    console.log("IP:", c_data);
    console.log(req.body);

    fs.appendFileSync(
        "data.json",
        JSON.stringify(req.body) + '\n',
        "utf-8"
    );

    res.send("registration completed");
});

app.listen(port, () => {
    console.log(`server is running at ${port}`);
});