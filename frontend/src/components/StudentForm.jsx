import { useState } from "react";
import { addStudent } from "../services/studentAPI";

function StudentForm({refresh}){

    const [student,setStudent]=useState({
        name:"",
        age:"",
        department:"",
        enrolled:true,
        status:"Active"
    })
    function handlechange(e){
        setStudent({
            ...student,[e.target.name]:e.target.value
        });
    }
    async function handlesubmit(e){
        e.preventDefault();
        await addStudent({
            ...student,
            age:Number(student.age)
        })
        alert("Student added Successfully");
        setStudent({
            name:"",
            age:"",
            department:"",
            enrolled:true,
            status:"Active"
        })
        refresh();
    }
    return(
        <div className="flex justify-center items-center p-10">
        <div className="student-form shadow-lg pl-130">
            
        <form onSubmit={handlesubmit}>
            <input
            className="student-input"
            name="name"
            placeholder="Student Name"
            value={student.name}
            onChange={handlechange}
            required />
            <input
            className="student-input"
            name="age"
             type="number"
             placeholder="age"
             value={student.age}
             onChange={handlechange}
             required />
            <input
            className="student-input"
            name="department"
            placeholder="Department"
            value={student.department}
            onChange={handlechange}
            required />
            <div className="flex items-center justify-center">
            <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700" type="submit">Add Student</button>
            </div>
            
        </form>
        </div>
        </div>
    )
}
export default StudentForm;