import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import axios from "axios";
const Login = () => {
  const navigate = useNavigate();
const [username,setUsername]=useState("")
  const clickHandler = async () => {
  try {
    const res = await axios.post("http://127.0.0.1:8000/api/set-username/", { username });
    Swal.fire({
      title: "Successful!",
      icon: "success",
      draggable: true,
    });
    navigate("/chat");
  } catch (err) {
    Swal.fire({
      title: "Error!",
      text: err.message,
      icon: "error",
      draggable: true,
    });
  }
};
  return (
    <div className="h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-amber-50 rounded-xl shadow-lg p-6">
        <div className="text-center text-slate-900 text-3xl font-bold mb-6">
          LOG IN
        </div>
        <input
          type="text"
          placeholder="Username"
          className="border border-gray-400 block w-full h-12 rounded-md px-3 mb-4 focus:outline-none focus:ring-2 focus:ring-slate-900"
       value={username}
       onChange={(e)=>setUsername(e.target.value)}
       />
        <button
          className="w-full h-12 rounded-md bg-slate-900 text-white font-semibold hover:bg-slate-800 transition"
          onClick={clickHandler}
        >
          LOG IN
        </button>
      </div>
    </div>
  );
};

export default Login;