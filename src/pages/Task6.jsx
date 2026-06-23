import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Task6 = () => {
  const navigate = useNavigate();

  const users = [
    { id: 1, name: "Ravi" },
    { id: 2, name: "Priya" },
    { id: 3, name: "Arun" }
  ];

  const [search, setSearch] = useState("");

  const handleChange = (e) => {
    setSearch(e.target.value);
  };

  const filteredUsers =
    search.trim() === ""
      ? []
      : users.filter((user) =>
          user.name.toLowerCase().includes(search.toLowerCase())
        );

  return (
    <>
      <div className="bg-pink-700 min-h-screen">
        <button className="bg-black text-2xl text-white font-bold rounded-3xl p-3 mx-5 my-5" onClick={() => navigate(-1)}>Back</button>
        <div className="flex justify-center">
          <div className="bg-white p-4 rounded-2xl w-fit">
            <h1 className="text-center font-bold text-2xl"> Search User </h1>

            <label htmlFor="search" className="font-semibold"> Enter User Name:</label>

            <input type="text" id="search" className="border-2 rounded-2xl  p-1" value={search} onChange={handleChange} />

            <div className="mt-4">
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <div
                    key={user.id}
                    className="bg-pink-300 p-3 rounded-2xl mb-3"
                  >
                    <p>
                      <span className="font-semibold">ID:</span> {user.id}
                    </p>
                    <p>
                      <span className="font-semibold">Name:</span> {user.name}
                    </p>
                  </div>
                ))
              ) : (
                search.trim() !== "" && (
                  <p className="text-red-600 ">
                    User not found
                  </p>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Task6;