const express=require("express");
const cors=require("cors");
const mongoose=require("mongoose");
require("dotenv").config();

const app=express()
app.use(express.json());
app.use(cors());

//atlas connection
mongoose.connect(process.env.MONGODB_URI)
.then(()=>{
    console.log("MongoDB Atlas Connected");
})
.catch((err)=>{
    console.log(err);
});

//student routes
const studentRoutes=require("./routes/studentRoutes");
app.use("/api/students",studentRoutes);

app.listen(7000,()=>{
    console.log("server running on port 7000")
});
