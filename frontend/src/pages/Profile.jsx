import React, { useRef, useState } from "react";
import axios from "axios";
import { IoCameraOutline } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";

import { IoIosArrowRoundBack } from "react-icons/io";

import { serverUrl } from "../main";
import { useNavigate } from "react-router-dom";
import { setUserData } from "../redux/userSlice";

function Profile() {
  const navigate = useNavigate();
  const { userData } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const [name, setName] = useState(userData?.name || "");
  const [frontendImage, setFrontendImage] = useState(
    userData?.image || "/dp.jpg"
  );
  const [backendImage, setBackendImage] = useState(null);
  const image = useRef();
  const [saving, setSaving] = useState(false);

  const handleImage = (e) => {
    const file = e.target.files[0];
    setBackendImage(file);
    setFrontendImage(URL.createObjectURL(file));
  };

  const handleProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append("name", name);
      if (backendImage) {
        formData.append("image", backendImage);
      }
      const result = await axios.put(
        `${serverUrl}/api/user/profile`,
        formData,
        { withCredentials: true }
      );
      dispatch(setUserData(result.data));
      setSaving(false);
    } catch (error) {
      console.log(error);
      setSaving(false);
    }
  };
  return (
    <div className="w-full h-[100vh] bg-slate-200 flex flex-col justify-center items-center gap-[20px]">
      <div
        className="fixed top-[20px] left-[20px] "
        onClick={() => navigate("/")}
      >
        <IoIosArrowRoundBack className="w-[50px] h-[50px] text-gray-600" />
      </div>
      <div
        className=" bg-white rounded-full  border-3 border-[#20c7ff] shadow-gray-400 shadow-lg relative"
        onClick={() => image.current.click()}
      >
        <div className="w-[200px] h-[200px] rounded-full overflow-hidden flex justify-center items-center">
          <img src={frontendImage} alt="" className="h-[100%]" />
        </div>
        <div className="absolute bottom-4 text-gray-700 right-5 w-[30px] h-[30px] rounded-full bg-[#20c7ff] flex justify-center items-center shadow-gray-300 shadow-lg">
          <IoCameraOutline className=" text-gray-700  w-[28px] h-[28px]" />
        </div>
      </div>
      <form
        className="w-[95%] max-w-[500px] flex flex-col gap-[20px] items-center justify-center"
        onSubmit={handleProfile}
      >
        <input
          type="file"
          accept="image/*"
          ref={image}
          hidden
          onChange={handleImage}
        />
        <input
          type="text"
          placeholder="Enter your name"
          className="w-[90%] h-[50px] outline-none border-[2px] border-[#20c7ff] px-[20px] py-[10px] bg-white rounded-lg shadow-gray-400 shadow-lg text-gray-700 text-[19px]"
          onChange={(e) => setName(e.target.value)}
          value={name}
        />
        <input
          type="text"
          readOnly
          className="w-[90%] h-[50px] outline-none border-[2px] border-[#20c7ff] px-[20px] py-[10px] bg-white rounded-lg shadow-gray-400 shadow-lg text-gray-400 text-[19px]"
          value={userData?.userName}
        />
        <input
          type="email"
          readOnly
          className="w-[90%] h-[50px] outline-none border-[2px] border-[#20c7ff] px-[20px] py-[10px] bg-white rounded-lg shadow-gray-400 shadow-lg text-gray-400 text-[19px]"
          value={userData?.email}
        />
        <button
          className="px-[20px] py-[10px] bg-[#20c7ff] rounded-2xl shadow-gray-400 shadow-lg text-[20px] w-[200px] mt-[20px] font-semibold hover:shadow-inner "
          disabled={saving}
        >
          {saving ? "Saving..." : "Save Profile"}
        </button>
      </form>
    </div>
  );
}

export default Profile;
