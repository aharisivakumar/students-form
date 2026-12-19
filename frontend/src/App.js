import { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
function App() {
  const [refresh,setRefresh]=useState(0);
  function refreshStudents(){
    setRefresh((prev)=>prev+1);
  }
  return (
    <div className="min-h-screen bg-gray-500">
      <h1 className="text-4xl font-bold p-5 pl-150">Student Management System</h1>
      <StudentForm refresh={refreshStudents}/>
      <StudentList refresh={refresh}/>
    </div>
  );
}

export default App;
