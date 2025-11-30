import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { serverUrl } from "../main";
import { ClipLoader } from "react-spinners";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";

function SignUp() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mobile, setMobile] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const handleSignUp = async (e) => {
    e.preventDefault();

    setLoading(true);
    setErr("");

    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/signup`,
        { userName, email, password, mobile },
        { withCredentials: true }
      );

      dispatch(setUserData(result.data));
      navigate("/profile");
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
      setErr(error?.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="w-full h-[100vh] bg-slate-200 flex items-center justify-center ">
      <div className="w-full max-w-[500px] h-[600px] bg-white rounded-lg shadow-gray-400 shadow-lg flex flex-col gap-[10px]">
        <div className="w-full h-[200px] bg-[#20c7ff] rounded-b-[30%] shadow-gray-400 shadow-lg flex items-center justify-center">
          <h1 className="text-gray-600 font-bold text-[30px] ">
            Welcome to <span className="text-white">BuddyChat</span>
          </h1>
        </div>

        <form className="w-full flex flex-col gap-[20px] items-center">
          <input
            type="text"
            placeholder="Enter your name"
            className="w-[90%] h-[50px] outline-none border-2 border-[#20c7ff] px-[20px] py-[10px] bg-white rounded-lg shadow-gray-400 shadow-lg text-gray-700 text-[19px]"
            onChange={(e) => {
              setUserName(e.target.value);
              setErr("");
            }}
            value={userName}
          />

          <input
            type="email"
            placeholder="Enter your email"
            className="w-[90%] h-[50px] outline-none border-2 border-[#20c7ff] px-[20px] py-[10px] bg-white rounded-lg shadow-gray-400 shadow-lg text-gray-700 text-[19px]"
            onChange={(e) => {
              setEmail(e.target.value);
              setErr("");
            }}
            value={email}
          />

          <input
            type="password"
            placeholder="Enter your password"
            className="w-[90%] h-[50px] outline-none border-2 border-[#20c7ff] px-[20px] py-[10px] bg-white rounded-lg shadow-gray-400 shadow-lg text-gray-700 text-[19px]"
            onChange={(e) => {
              setPassword(e.target.value);
              setErr("");
            }}
            value={password}
          />

          <input
            type="text"
            placeholder="Enter your mobile no"
            className="w-[90%] h-[50px] outline-none border-2 border-[#20c7ff] px-[20px] py-[10px] bg-white rounded-lg shadow-gray-400 shadow-lg text-gray-700 text-[19px]"
            onChange={(e) => {
              setMobile(e.target.value);
              setErr("");
            }}
            value={mobile}
          />

          <button
            className="px-[20px] py-[10px] bg-[#20c7ff] rounded-2xl shadow-gray-400 shadow-lg text-[20px] w-[200px] mt-[20px] font-semibold hover:shadow-inner "
            onClick={handleSignUp}
            disabled={loading}
          >
            {loading ? <ClipLoader size={20} color="white" /> : "Sign up"}
          </button>

          {err && <p className="text-red-500 text-center my-[10px] ">*{err}</p>}

          <p className="cursor-pointer" onClick={() => navigate("/login")}>
            Already Have An Account ?{" "}
            <span className="text-[#20c7ff] mb-[5px] text-[bold]">Login</span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default SignUp;
