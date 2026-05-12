const express = require("express");
const router = express.Router();


router.get("/",(req,res)=>{
    res.send("hi i get Customer");
});

router.get("/:id",(req,res)=>{
res.send("hi i get Customer");
});

router.post("/",(req,res)=>{
res.send("hi i post Customer");
});

router.delete("/:id",(req,res)=>{
res.send("hi i delete Customer");
});


module.exports = router;