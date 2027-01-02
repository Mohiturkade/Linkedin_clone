import React, { useContext } from "react";
import logo from "../assets/logo.svg";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authDataContext } from "../context/AuthContext";
import { UserDataContext } from "../context/UserContext";
import axios from "axios";

function Login() {
  const [show, setShow] = useState(false);
  let { serverUrl } = useContext(authDataContext);
  let navigate = useNavigate();

  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let [loading, setLoading] = useState(false);
  let [err, setErr] = useState("");
  let {userData , setUserData} = useContext(UserDataContext);

  const handleSignIn = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      let result = await axios.post(
        serverUrl + "/api/auth/login",
        {
          email,
          password,
        },
        { withCredentials: true },
      );

      setUserData(result.data);

      navigate("/");

      console.log(result);
      setLoading(false);

      setEmail("");
      setPassword("");
      setErr("");
    } catch (error) {
      console.log(error.response.data.message);
      setErr(error.response?.data?.message ||
      error.message ||
      "Something went wrong");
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
        onSubmit={handleSignIn}
      >
        <h1 className="text-gray-800 text-[30px] font-semibold">Sign In</h1>

        <input
          type="email"
          placeholder="Email"
          required
          className="w-[100%] h-[50px] border-2 border-gray-600 text-gray-800 text-[18px] px-[20px] py[10px] rounded-md"
          onChange={(e) => setEmail(e.target.value)}
        />

        <div className="w-[100%] h-[50px] border-2 border-gray-600 text-gray-800 text-[18px] rounded-md relative">
          <input
            type={show === "hidden" ? "text" : "password"}
            placeholder="Password"
            required
            className="w-full h-full  border-none border-gray-600 text-gray-800 text-[18px] px-[20px] py[10px] rounded-md"
            onChange={(e) => setPassword(e.target.value)}
          />
          <span
            onClick={() => setShow(show === "hidden" ? "show" : "hidden")}
            className="absolute right-[10px] top-[10px] font-semibold text-[#0a66c2]  cursor-pointer"
          >
            {show? "show" : "hidden"}
          </span>
        </div>

        {err && <p className="text-center text-red-600">*{err}</p>}

        <button
          className="w-[100%] h-[50px] rounded-full bg-[#0a66c2] mt-[40px] text-white"
          type="submit"
          disabled={loading}
        >
          {loading ? "Loading..." : "Sign In"}
        </button>
        <p className="text-center cursor-pointer ">
          Don't have an account ?{" "}
          <span className="text-[#0a66c2]" onClick={() => navigate("/signup")}>
            Sign up
          </span>
        </p>
      </form>
    </div>
  );
}

export default Login;
