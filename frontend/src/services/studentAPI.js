import axios from "axios"
const API=axios.create({baseURL:"http://localhost:7000/api/students"});
export const getStudents=()=>
API.get("/");
export const addStudent=(data)=>
API.post("/",data);
export const updateStudent=(id,data)=>
API.put(`/${id}`,data);
export const deleteStudent=(id,data)=>
API.delete(`/${id}`);