const gigmodel=require("../models/gigmodel.js")

const gigcontrol={ //an obj
    orderTrack:((req,res)=>{
        res.send("order reaching")
    }),
    assignOrder:((req,res)=>{
        res.send("an order has been assigned")
    })

}

module.exports=gigcontrol; //"Whenever someone requires this file, give them the gigcontrol object."