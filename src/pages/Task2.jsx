import { useNavigate } from "react-router-dom"

const Task2 = () => {
    const navigate=useNavigate()
   const products = [ { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 20000 }, 
    { id: 3, name: "Watch", price: 3000 } ];
    const getProductNames = () => products.map((e)=>e.name)
    
    console.log(getProductNames);
    
  return (
    <>
    <div className="bg-pink-700 min-h-screen">
         <button className="bg-black text-2xl text-white font-bold rounded-3xl p-3 mx-5 my-5" onClick={()=>navigate(-1)}>Back</button>
         <h1 className="font-bold text-2xl mx-10">Product Names:</h1>
        <div className="bg-white rounded-2xl border-2 p-4 w-fit  mx-20">
            {getProductNames().map((e, i) => (
        <p key={i}>{e}</p>
      ))}
        </div>
    </div>
   
    </>
  )
}

export default Task2