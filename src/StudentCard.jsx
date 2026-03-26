import React from "react";

function StudentCard({ student }){

return(

<div className="card">

<h3>{student.name}</h3>
<p>Course: {student.course}</p>

{/* STEP 4 – CONDITIONAL RENDERING */}
<p>
Status: {student.isActive ? "Active" : "Inactive"}
</p>

</div>

);

}

export default StudentCard;