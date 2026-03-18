
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const axios = require("axios");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB connected"))
.catch(err=>console.log(err));

app.get("/api/github/repos", async (req,res)=>{
 try{
   const response = await axios.get(`https://api.github.com/users/${process.env.GITHUB_USERNAME}/repos`);
   res.json(response.data);
 }catch(err){
   res.status(500).json({error:"GitHub fetch failed"});
 }
});

app.get("/api/analytics/commits", async (req,res)=>{
 const fakeAnalytics = [
   {day:"Mon", commits:4},
   {day:"Tue", commits:7},
   {day:"Wed", commits:2},
   {day:"Thu", commits:9},
   {day:"Fri", commits:5}
 ];
 res.json(fakeAnalytics);
});

app.listen(5000, ()=> console.log("DevTrack Pro backend running"));
