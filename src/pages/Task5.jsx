import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Task5 = () => {
  const navigate=useNavigate()
  const [course,setCourse]=useState("")
  const handleChange=(e)=>{
    setCourse(e.target.value)
  }
  const students = [ { name: "Ravi", course: "MERN" },
     { name: "Priya", course: "Java" }, 
     { name: "Arun", course: "MERN" } ]; 

  const mernStudents = students.filter((e)=>e.course=="MERN"
  );

  const javaStudents = students.filter((e)=>e.course=="Java"
  );
  return (
    <>

    <div className="bg-pink-700 min-h-screen ">
          <button className="bg-black text-2xl text-white font-bold rounded-3xl p-3 mx-5 my-5" onClick={()=>navigate(-1)}>Back</button>
<div className="flex items-center justify-center">
      <div className="bg-white p-4 rounded-2xl w-70 mx-20">
        <h1 className="font-bold text-2xl text-center">All Students</h1>
        {students.map((e,i)=>(
          <div key={i}  className="bg-pink-400 p-3 rounded-2xl mb-5">
             <p ><span className="font-semibold text-center">Student {i+1}</span></p>
            <p ><span className="font-semibold">Name:</span>{e.name}</p>
            <p ><span className="font-semibold">Course:</span>{e.course}</p>
          </div>
          
        ))}
    </div>
    <div>
       <div className="bg-white rounded-2xl p-4 w-fit mb-5 mx-25">
          <label htmlFor="">Select Course</label>
        <select className="border-2 rounded mx-5" name="" id="" onChange={handleChange}>
      <option >MERN</option>
      <option >JAVA</option>
    </select>
    </div>
    

    {course=="MERN"?
   <div className="bg-white p-4 rounded-2xl w-70 mx-20">
        <h1 className="font-bold text-2xl text-center">MERN Students</h1>
        {mernStudents.map((e,i)=>(
          <div key={i}  className="bg-pink-400 p-3 rounded-2xl mb-5">
             <p ><span className="font-semibold text-center">Student {i+1}</span></p>
            <p ><span className="font-semibold">Name:</span>{e.name}</p>
            <p ><span className="font-semibold">Course:</span>{e.course}</p>
          </div>
          
        ))}
    </div>: 
    <div className="bg-white p-4 rounded-2xl w-70 mx-20">
        <h1 className="font-bold text-2xl text-center">Java Students</h1>
        {javaStudents.map((e,i)=>(
          <div key={i}  className="bg-pink-400 p-3 rounded-2xl mb-5">
             <p ><span className="font-semibold text-center">Student {i+1}</span></p>
            <p ><span className="font-semibold">Name:</span>{e.name}</p>
            <p ><span className="font-semibold">Course:</span>{e.course}</p>
          </div>
          
        ))}
    </div>
}
    </div>
</div>
    
   
   
   
    
    </div>
       
    </>
  )
}

export default Task5