import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Task4 = () => {
  
    const navigate=useNavigate()
  const users = [ { id: 1, name: "Ravi" }, 
    { id: 2, name: "Priya" }, 
    { id: 3, name: "Arun" } ];

    const [id,setId]=useState()
    const handleChange=(e)=>{
        setId(Number(e.target.value))
    }
  const getUserById = (id) => {
    return users.find((user) => user.id === id);
  };

  const user = getUserById(id);

  return (
    <>
    <div className="bg-pink-700 min-h-screen">
       <button className="bg-black text-2xl text-white font-bold rounded-3xl p-3 mx-5 my-5" onClick={()=>navigate(-1)}>Back</button>
    <div className="flex justify-center">
          <div className="bg-white p-4 rounded w-fit">
      <h1 className="text-center font-bold">Find User</h1>
      <label htmlFor="id">Enter User ID:</label>
      <input type="text" id="id" className="border-2 rounded-2xl mx-2 p-1" onChange={handleChange} />  
      {user ? (
        <div className="bg-pink-300 p-3 rounded-2xl mb-3 mt-2">
            <p>ID: {user.id}</p>
            <p>Name: {user.name}</p>
        </div>): <p className="text-red-600 ">User not found</p>}
    </div>
    </div>
    
    </div>
   
    </>
    
  );
};

export default Task4;