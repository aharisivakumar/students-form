const mongoose=require("mongoose");
const studentSchema=new
mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    age:{
        type:Number,
        required:true,
    },
    department:{
        type:String,
        required:true,
    },
    enrolled:{
        type:Boolean,
        default:true,
    },
    status:{
        type:String,
        default:"Active"
    }
});
const Student=mongoose.model("Student",studentSchema);
module.exports=Student;
