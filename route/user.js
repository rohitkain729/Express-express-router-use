const express = require("express");
const router = express.Router();


// user

router.get("/",(req,res)=>{
res.send("hi i get user");
});


router.get("/:id",(req,res)=>{
res.send("hi i get by id user");
});

router.post("/",(req,res)=>{
res.send("hi i post user");
});




router.delete("/:id",(req,res)=>{
res.send("hi i delete user");
});


module.exports = router;