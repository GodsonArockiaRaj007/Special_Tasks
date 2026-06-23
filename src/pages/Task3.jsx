import { useNavigate } from "react-router-dom"

const Task3 = () => {
    const navigate=useNavigate()
  const marks = { html: 80, css: 90, js: 85 };

  const calculateTotalMarks = () => Object.values(marks).reduce((total, mark) => total + mark,0);

  return (

    <>

    <div className="bg-pink-700 min-h-screen">
         <button className="bg-black text-2xl text-white font-bold rounded-3xl p-3 mx-5 my-5" onClick={()=>navigate(-1)}>Back</button>
     <div className="bg-white p-4 rounded-2xl w-fit mx-10">
      <h1 className="font-bold">Marks</h1>

      <p>HTML: {marks.html}</p>
      <p>CSS: {marks.css}</p>
      <p>JS: {marks.js}</p>

      <h2>Total Marks: <span className="bg-green-500 p-2 rounded">{calculateTotalMarks()}/300</span></h2>
    </div>
    </div>
   
    </>
   
  );
};

export default Task3;