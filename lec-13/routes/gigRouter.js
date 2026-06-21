const express = require("express");
const route = express.Router();

const controllers = require("../controller/gitController.js");

route.get("/", controllers.orderTrack);
route.get("/assignorder", controllers.assignOrder);


module.exports = route; 