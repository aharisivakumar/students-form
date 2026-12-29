import axios from "axios"
const API=axios.create({baseURL:process.env.REACT_APP_API_URL});
export const getStudents=()=>
API.get("/api/students");
export const addStudent=(data)=>
API.post("/api/students",data);
export const updateStudent=(id,data)=>
API.put(`api/students/${id}`,data);
export const deleteStudent=(id,data)=>
API.delete(`api/students/${id}`);
