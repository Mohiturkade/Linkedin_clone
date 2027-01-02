import React, { useContext } from "react";
import logo from "../assets/logo.svg";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authDataContext } from "../context/AuthContext";
import axios from "axios";
import { UserDataContext } from "../context/UserContext";

function Signup() {
  const [show, setShow] = useState(false);
  let { serverUrl } = useContext(authDataContext);
  let navigate = useNavigate();
  let [firstName, setFirstName] = useState("");
  let [lastName, setLastName] = useState("");
  let [userName, setUserName] = useState("");
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let [loading, setLoading] = useState(false);
  let [err, setErr] = useState("");
  let { userData, setUserData } = useContext(UserDataContext);

  const handleSignUp = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      let result = await axios.post(
        serverUrl + "/api/auth/signup",
        {
          firstName,
          lastName,
          userName,
          email,
          password,
        },
        { withCredentials: true },
      );
      console.log(result);
      setUserData(result.data);
      navigate("/");
      setLoading(false);
      setFirstName("");
      setLastName("");
      setUserName("");
      setEmail("");
      setPassword("");
      setErr("");
    } catch (error) {
      setErr(error.response.data.message);
      setLoading(false);
    }

  };
  return (
    <div className="w-full h-screen bg-[white] flex flex-col items-center  justify-start gap-[10px]">
      <div className="p-[30px] lg:p-[35px] w-full h-[80px] flex items-center">
        <img src={logo} alt="logo" />
      </div>

      <form
        action=""
        className="w-[90%] max-w-[400px] h-[600px] md:shadow-xl flex flex-col  justify-center gap-[10px] p-[15px]"
        onSubmit={handleSignUp}
      >
        <h1 className="text-gray-800 text-[30px] font-semibold">Sign Up</h1>
        <input
          type="text"
          placeholder="Firstname"
          required
          className="w-[100%] h-[50px] border-2 border-gray-600 text-gray-800 text-[18px] px-[20px] py[10px] rounded-md"
          onChange={(e) => setFirstName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Lastname"
          required
          className="w-[100%] h-[50px] border-2 border-gray-600 text-gray-800 text-[18px] px-[20px] py[10px] rounded-md"
          onChange={(e) => setLastName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Username"
          required
          className="w-[100%] h-[50px] border-2 border-gray-600 text-gray-800 text-[18px] px-[20px] py[10px] rounded-md"
          onChange={(e) => setUserName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          required
          className="w-[100%] h-[50px] border-2 border-gray-600 text-gray-800 text-[18px] px-[20px] py[10px] rounded-md"
          onChange={(e) => setEmail(e.target.value)}
        />

        <div className="w-[100%] h-[50px] border-2 border-gray-600 text-gray-800 text-[18px] rounded-md relative">
          <input
            type={show ? "text" : "password"}
            placeholder="Password"
            required
            className="w-full h-full  border-none border-gray-600 text-gray-800 text-[18px] px-[20px] py[10px] rounded-md"
            onChange={(e) => setPassword(e.target.value)}
          />
          <span
            onClick={() => setShow(show === "hidden" ? "show" : "hidden")}
            className="absolute right-[10px] top-[10px] font-semibold text-[#0a66c2]  cursor-pointer"
          >
            {show === "hidden" ? "show" : "hidden"}
          </span>
        </div>

        {err && <p className="text-center text-red-600">*{err}</p>}

        <button
          className="w-[100%] h-[50px] rounded-full bg-[#0a66c2] mt-[40px] text-white"
          type="submit"
          disabled={loading}
        >
          {loading ? "Loading..." : "Sign Up"}
        </button>
        <p className="text-center cursor-pointer ">
          Already have an account ?{" "}
          <span className="text-[#0a66c2]" onClick={() => navigate("/login")}>
            Sign in
          </span>
        </p>
      </form>
    </div>
  );
}

export default Signup;
