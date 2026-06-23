import { useNavigate } from "react-router-dom"

const Task1 = () => {
    const navigate= useNavigate()
    const employees = [ 
        { id: 1, name: "Ravi", salary: 25000 }, 
        { id: 2, name: "Priya", salary: 45000 }, 
        { id: 3, name: "Arun", salary: 55000 } ]

    const newEmployees=employees.filter((e)=>e.salary>40000)
  return (
    <>
    <div className="bg-pink-700 min-h-screen">
            <button className="bg-black text-2xl text-white font-bold rounded-3xl p-3 mx-5 my-5" onClick={()=>navigate(-1)}>Back</button>
            <h1 className="text-4xl font-bold text-center mb-5">Employee Filtering</h1>
            <div className="flex justify-center items-center gap-30">
                    <div className="bg-white rounded-2xl p-5 w-fit">
        <h1 className="text-xl font-bold ">Employees Before Filtering </h1>
        {employees.map((e,i)=>(
            <div className="bg-pink-500 border-2 rounded-2xl p-5 my-5" key={i}>
                <p className="font-bold">Employee{i+1}</p>
                <p><span className="font-semibold">ID:</span> {e.id}</p>
                <p><span className="font-semibold">Name:</span> {e.name}</p>
                <p><span className="font-semibold">Salary:</span> {e.salary}</p>
            </div>
            
        ))}
    </div>

     <div className="bg-white rounded-2xl p-5 w-fit">
        <h1 className="text-xl font-bold ">Employees After Filtering by salary more 40000</h1>
        {newEmployees.map((e,i)=>(
            <div className="bg-pink-500 border-2 rounded-2xl p-5 my-5"  key={i}>
                <p><span className="font-semibold">ID:</span> {e.id}</p>
                <p><span className="font-semibold">Name:</span> {e.name}</p>
                <p><span className="font-semibold">Salary:</span> {e.salary}</p>
            </div>
            
        ))}
    </div>
            </div>
    
    </div>
    
    </>
  )
}

export default Task1