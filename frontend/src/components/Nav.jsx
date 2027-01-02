import React, { useContext } from "react";
import axios from "axios";
import { useState } from "react";
import logo2 from "../assets/logo2.png";
import { IoSearchSharp } from "react-icons/io5";
import { MdHome } from "react-icons/md";
import { FaUserGroup } from "react-icons/fa6";
import { IoIosNotifications } from "react-icons/io";
import user from "../assets/user.png";
import { UserDataContext } from "../context/UserContext";
import { authDataContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Nav() {
  const [isSearchActive, setIsSearchActive] = useState(false);
  const { userData, setUserData } = useContext(UserDataContext);
  const { serverUrl } = useContext(authDataContext);
  const navigate = useNavigate();
  const [activePopUp, setActivePopUp] = useState(false);

  const handleSignOut = async () => {
    try {
      let result = await axios.get(serverUrl + "/api/auth/logout", {
        withCredentials: true,
      });
      console.log(result);
      setUserData(null);
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="w-full h-[80px] bg-[white] fixed top-0 shadow-lg flex justify-between md:justify-around px-[5px]">
      <div className="flex justify-center items-center gap-[10px] ">
        <div>
          <img
            src={logo2}
            alt=""
            className="w-[50px] "
            onClick={() => setIsSearchActive(false)}
          />
        </div>
        <div>
          {!isSearchActive && (
            <IoSearchSharp
              className="w-[23px] h-[23px] text-gray-600 lg:hidden"
              onClick={() => setIsSearchActive(true)}
            />
          )}
        </div>
        <form
          className={`w-[190px] lg:w-[300px] h-[40px] bg-[#f3f2ee] lg:flex items-center gap-[10px] px-[10px] py-[5px] rounded-md ${!isSearchActive ? "hidden" : "flex"}`}
        >
          <div>
            <IoSearchSharp className="w-[23px] h-[23px] text-gray-600" />
          </div>
          <input
            type="text"
            placeholder="Search..."
            className="w-[80%] h-full bg-transparent outline-none border-0"
          />
        </form>
      </div>

      <div className="flex justify-center items-center gap-[20px] relative">
        { activePopUp && 
        <div className="w-[300px] min-h-[300px] bg-white shadow-lg absolute top-[85px] rounded-lg flex flex-col items-center p-[20px] gap-[20px] ">
          <div className="w-[70px] h-[70px] rounded-full overflow-hidden">
            <img src={user} alt="" className=" text-gray-600 w-full h-full" />
          </div>
          <p className="text-[19px] font-semibold text-gray-700">{`${userData.firstName} ${userData.lastName}`}</p>
          <button className="w-[100%] h-[40px] rounded-full border-2 border-[#2dc0ff] text-[#2dc0ff]">
            View Profile
          </button>
          <div className="w-full h-[1px] bg-gray-700"></div>

          <div className=" flex w-full items-center justify-start text-gray-600 gap-[10px]">
            <FaUserGroup className="w-[23px] h-[23px] text-gray-600" />
            <p>My Network</p>
          </div>

          <button
            onClick={handleSignOut}
            className="w-[100%] h-[40px] rounded-full border-2 border-[#da1919] text-[#da1919]"
          >
            Sign Out
          </button>
        </div> }

        <div className="lg:flex flex-col justify-center items-center text-gray-600 hidden">
          <MdHome className="w-[23px] h-[23px] text-gray-600" />
          <p>Home</p>
        </div>

        <div className="md:flex flex-col justify-center items-center text-gray-600 hidden">
          <FaUserGroup className="w-[23px] h-[23px] text-gray-600" />
          <p>My Network</p>
        </div>

        <div className="flex flex-col justify-center items-center text-gray-600">
          <IoIosNotifications className="w-[23px] h-[23px] text-gray-600" />
          <p className="hidden md:block">Notification</p>
        </div>

        <div className="flex flex-col justify-center items-center text-gray-600 w-[50px] h-[50px] rounded-full overflow-hidden" onClick={() => setActivePopUp((prev) => !prev)}>
          <img src={user} alt="" className=" text-gray-600 w-full h-full" />
        </div>
      </div>
    </div>
  );
}

export default Nav;
