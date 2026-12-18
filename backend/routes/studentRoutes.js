const express=require("express");
const router=express.Router();

//insrert student
const Student=require("../models/students")
router.post("/",async(req,res)=>{
    try{
        const student=new
        Student(req.body);
        await student.save();
        res.status(201).json(student);
    }
    catch(error){
        res.status(400).json({message:error.message});
    }
});

//insert multiple
router.post("/many",async(req,res)=>{
    try{
        const students=await
        Student.insertMany(req.body);
        res.status(201).json(students);
    }
    catch(error){
        res.status(400).json({message:error.message});
    }
});

//get all students
router.get("/",async(req,res)=>{
    try{
        const students=await
        Student.find();
        res.json(students);
    }
    catch(error){
        res.status(500).json({message:error.message});
    }
});

//filter student
router.get("/filter",async(req,res)=>{
    try{
        const students=await
        Student.find(req.query);
        res.json(students);
    }
    catch(error){
        res.status(400).json({message:error.message});
    }
})

//update one student
router.put("/:id",async(req,res)=>{
    try{
        const student = await
        Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true,
            runValidators:true}
            );
            res.json(student);
    }
    catch(error){
        res.status(400).json({message:error.message});
    }
});

//update multiple
router.put("/bulk/update/:department",async(req,res)=>{
    try{
        const result=await
        Student.updateMany(
            {department:
                req.params.department},
         {$set:req.body}
        );
        res.json(result);
    }
    catch(error){
        res.status(400).json({
            message:error.message
        });
    }
});

//delete one student
router.delete("/:id",async(req,res)=>{
    try{
        const student=await
        Student.findByIdAndDelete(req.params.id)
        res.json({message:"Student Deleted Successfully"});
    }
    catch(error){
        res.status(400).json({
            message:error.message
        });
    }
})

//delete all student
router.delete("/",async(req,res)=>{
    try{
        const result=await
        Student.deleteMany({});
    }
    catch(error){
        res.status(500).json({message:error.message});
    }
});

module.exports=router;