import axios from "axios"
const API=axios.create({baseURL:import.meta.env.REACT_APP_API_URL});
export const getStudents=()=>
API.get("/");
export const addStudent=(data)=>
API.post("/",data);
export const updateStudent=(id,data)=>
API.put(`/${id}`,data);
export const deleteStudent=(id,data)=>
API.delete(`/${id}`);
