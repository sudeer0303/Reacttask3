import React from "react";
import StudentCard from "./StudentCard";
import "./App.css";

function App(){

// STEP 1 – STUDENT DATA
const students = [

{ id:1, name:"Arun", course:"React", isActive:true },
{ id:2, name:"Priya", course:"Node", isActive:false },
{ id:3, name:"Karthik", course:"Java", isActive:true },
{ id:4, name:"Meena", course:"Python", isActive:false },
{ id:5, name:"Sudeer", course:"Full Stack", isActive:true }

];

return(

<div className="container">

<h1>Student List</h1>

{/* STEP 3 – LIST RENDERING */}
{students.map((student) => (

<StudentCard key={student.id} student={student} />

))}

</div>

);

}

export default App;