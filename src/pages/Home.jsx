import { useNavigate } from "react-router-dom"

const Home = () => {
    const navigate=useNavigate()
  return (
    
    <>
    <div className="bg-pink-700 min-h-screen">
      <h1 className="font-bold text-4xl text-center mb-15">My Tasks</h1>
      <div className="flex flex-col gap-7 justify-center items-center">
        <button className=" bg-pink-500 font-semibold text-2xl p-5 border-2 rounded-3xl w-fit" onClick={()=>navigate("/task1")}>Task1</button>
        <button className=" bg-pink-500 font-semibold text-2xl p-5 border-2 rounded-3xl w-fit" onClick={()=>navigate("/task2")}>Task2</button>
        <button className=" bg-pink-500 font-semibold text-2xl p-5 border-2 rounded-3xl w-fit" onClick={()=>navigate("/task3")}>Task3</button>
        <button className=" bg-pink-500 font-semibold text-2xl p-5 border-2 rounded-3xl w-fit" onClick={()=>navigate("/task4")}>Task4</button>
        <button className=" bg-pink-500 font-semibold text-2xl p-5 border-2 rounded-3xl w-fit" onClick={()=>navigate("/task5")}>Task5</button>
        <button className=" bg-pink-500 font-semibold text-2xl p-5 border-2 rounded-3xl w-fit" onClick={()=>navigate("/task6")}>Task6</button>
        <button className=" bg-pink-500 font-semibold text-2xl p-5 border-2 rounded-3xl w-fit" onClick={()=>navigate("/task7")}>Task7</button>
    </div>
    </div>
    
    </>
  )
}

export default Home