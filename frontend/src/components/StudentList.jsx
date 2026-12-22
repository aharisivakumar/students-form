import { useEffect, useState } from "react";
import { getStudents,deleteStudent } from "../services/studentAPI";
import'../studentlist.css';
function StudentList({refresh}){
    const[students,setStudents]=useState([]);
    async function loadStudents(){
        try{
            const response=await getStudents();
            console.log("API Response:",response.data);
            setStudents(response.data);
        }
        catch(error){
            console.log("Error:",error);
        }
    }
    useEffect(()=>{
        loadStudents();
    },
    [refresh]);
    async function handleDelete(id){
        await deleteStudent(id);
        loadStudents();
    }
    return(

        <div className=" bg-violet-600 flext-items-center pb-30 p-5 rounded-lg m-5">
            <h2 className="text-2xl font-bold mb-5 pl-170 pt-10">Student List</h2>
            <table className="student-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Department</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((student)=>(
                        <tr key={student._id}>
                            <td>{student.name}</td>
                            <td>{student.age}</td>
                            <td>{student.department}</td>
                            <td><button className="bg-red-500 font-bold text-white px-3 py-1 rounded ml-2 cursor-pointer hover:bg-green-500" onClick={()=>handleDelete(student._id)}>Delete</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
export default StudentList;
