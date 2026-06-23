import { useNavigate } from "react-router-dom";


const Task7 = () => {
  const navigate=useNavigate()
  const students = [
    { id: 1, name: "Ravi", marks: 80 },
    { id: 2, name: "Priya", marks: 95 },
    { id: 3, name: "Arun", marks: 60 },
  ];

  // find()
  const getTopper = () => {
    const highestMarks = Math.max(...students.map((s) => s.marks));
    return students.find((s) => s.marks === highestMarks);
  };

  // reduce()
  const getAverage = () => {
    const total = students.reduce((sum, student) => sum + student.marks, 0);
    return (total / students.length).toFixed(2);
  };

  // filter()
  const getPassedStudents = () => {
    return students.filter((student) => student.marks >= 50);
  };

  const topper = getTopper();
  const average = getAverage();
  const passedStudents = getPassedStudents();

  return (

    <div className="bg-pink-700 min-h-screen">
                 <button className="bg-black text-2xl text-white font-bold rounded-3xl p-3 mx-5 my-5" onClick={()=>navigate(-1)}>Back</button>

    <div className=" flex">
<div className="bg-white p-4 rounded-2xl w-70 mx-20">
        <h1 className="font-bold text-2xl text-center">All Students</h1>
        {students.map((e,i)=>(
          <div key={i}  className="bg-pink-400 p-3 rounded-2xl mb-5">
             <p ><span className="font-semibold text-center">Student {i+1}</span></p>
            <p ><span className="font-semibold">ID:</span>{e.id}</p>
            <p ><span className="font-semibold">Name:</span>{e.name}</p>
             <p ><span className="font-semibold">Mark:</span>{e.marks}</p>
          </div>
          
        ))}
    </div>
    <div >
          <h1 className="text-2xl font-bold mb-4 text-center">Student Dashboard</h1>
<div className="flex gap-10">
          <div className="mb-4 bg-white p-4 rounded-2xl">
        <h2 className="text-xl font-semibold">Topper</h2>
        <p>
          {topper.name} - {topper.marks} Marks
        </p>
      </div>

      <div className="mb-4  bg-white p-4 rounded-2xl">
        <h2 className="text-xl font-semibold">Average Marks</h2>
        <p>{average}</p>
      </div>

      <div className=" bg-white p-4 rounded-2xl">
        <h2 className="text-xl font-semibold">Passed Students</h2>
        {passedStudents.map((student) => (
          <p key={student.id}>
            {student.name} - {student.marks}
          </p>
        ))}
      </div>
      </div>
    </div>
      

      </div>

  
      
    </div>
  );
};

export default Task7;