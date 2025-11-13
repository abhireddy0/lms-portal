import React, { useState } from "react";
import logo from "../assets/logo.png";
import google from "../assets/google.jpg";
import { IoEyeOutline, IoEye } from "react-icons/io5";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { serverUrl } from "../axios/server"
import { toast } from "react-toastify";
import { ClipLoader } from "react-spinners";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../../utils/firebase";

function Signup() {
  const [show, setShow] = useState(false);
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const handleSignup = async () => {
    setLoading(true);
    try {
      const result = await axios.post(
        serverUrl + "/api/auth/signup",
        { name, email, password, role },
        { withCredentials: true }
      );
      dispatch(setUserData(result.data));
      toast.success("Signup successfully");
      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  }




const googleSignUp =async  ()=>{
  try {  
    const response = await signInWithPopup(auth,provider)
let user = response.user
let name = user.displayName
let email = user.email
const result = await axios.post(serverUrl + "/api/auth/googleauth",{name,email,role}, {withCredentials:true} )
    dispatch(setUserData(result.data));
    navigate("/");
    toast.success("Signup successfully");

  } catch (error) {
   toast.error(error.response.data.message)
    
  }
} 



  return (
    <div className="bg-[#dddbdb] w-screen h-screen flex items-center justify-center">
      <form
        className="w-[800px] h-[500px] bg-white shadow-xl rounded-2xl flex overflow-hidden"
        onSubmit={(e) => e.preventDefault()}
      >
        {/* left div */}
        <div className="w-1/2 h-full flex flex-col items-center justify-center gap-3">
          <div className="flex flex-col items-center justify-center w-full">
            <h1 className="font-semibold text-black text-2xl">Let's get started</h1>
            <h2 className="text-[#999797] text-[18px] mb-3">Create your account</h2>

            {/* Name */}
            <div className="flex flex-col gap-1 w-[80%] items-start justify-center px-3">
              <label htmlFor="name" className="font-semibold">Name</label>
              <input
                id="name"
                type="text"
                placeholder="Your name"
                onChange={(e) => setName(e.target.value)}
                value={name}
                className="border w-full h-[40px] border-[#e7e6e6] text-[15px] px-[20px] rounded-md focus:outline-none focus:ring-2 focus:ring-black/30"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1 w-[80%] items-start justify-center px-3">
              <label htmlFor="email" className="font-semibold">Email</label>
              <input
                id="email"
                type="email"
                placeholder="Your Email"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                className="border w-full h-[40px] border-[#e7e6e6] text-[15px] px-[20px] rounded-md focus:outline-none focus:ring-2 focus:ring-black/30"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1 w-[80%] items-start justify-center px-3 relative">
              <label htmlFor="password" className="font-semibold">Password</label>
              <input
                id="password"
                type={show ? "text" : "password"}
                placeholder="Your password"
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                className="border w-full h-[40px] border-[#e7e6e6] text-[15px] px-[20px] rounded-md focus:outline-none focus:ring-2 focus:ring-black/30 pr-10"
              />
              {show ? (
                <IoEye
                  className="absolute w-[20px] h-[20px] cursor-pointer right-[5%] bottom-[10%]"
                  onClick={() => setShow(false)}
                />
              ) : (
                <IoEyeOutline
                  className="absolute w-[20px] h-[20px] cursor-pointer right-[5%] bottom-[10%]"
                  onClick={() => setShow(true)}
                />
              )}
            </div>

            {/* Role buttons */}
            <div className="flex md:w-[50%] w-[70%] items-center justify-between mt-1">
              <span
                className={`px-[10px] py-[5px] border-2 rounded-xl cursor-pointer hover:border-black transition-colors ${
                  role === "student" ? "border-black" : "border-[#646464]"
                }`}
                onClick={() => setRole("student")}
              >
                Student
              </span>
              <span
                className={`px-[10px] py-[5px] border-2 rounded-xl cursor-pointer hover:border-black transition-colors ${
                  role === "educator" ? "border-black" : "border-[#646464]"
                }`}
                onClick={() => setRole("educator")}
              >
                Educator
              </span>
            </div>

            {/* Signup button */}
            <button
              type="submit"
              className="w-[80%] h-[40px] mt-2 cursor-pointer bg-black text-white rounded-2xl hover:bg-black/90 transition-colors"
              onClick={handleSignup}
              disabled={loading}
            >
              {loading ? <ClipLoader size={30} color="white" /> : "Signup"}
            </button>

            {/* Divider */}
            <div className="w-[80%] flex items-center gap-2 mt-3">
              <div className="w-[25%] h-[1px] bg-[#c4c4c4]" />
              <div className="w-[50%] text-[15px] text-[#6f6f6f] flex items-center justify-center">
                Or continue
              </div>
              <div className="w-[25%] h-[1px] bg-[#c4c4c4]" />
            </div>

            {/* Google button */}
            <button
              type="button"
              aria-label="Continue with Google"
              className="w-[80%] h-[44px] mt-2 bg-white border border-[#e7e6e6] rounded-lg flex items-center justify-center gap-3 hover:border-black/60 active:scale-[.99] transition"
              onClick={googleSignUp}
            >
              <img src={google} alt="Google" className="w-[22px] h-[22px] object-contain" />
              <span className="text-[15px] text-neutral-700 font-medium">
                Continue with Google
              </span>
            </button>

            {/* Already have an account? Login */}
            <p className="text-[#6f6f6f] text-sm mt-2">
              Already have an account?{" "}
              <Link to="/login" className="underline text-black hover:text-black/80">
                Login
              </Link>
            </p>
          </div>
        </div>

        {/* right div */}
        <div className="w-1/2 h-full rounded-r-2xl bg-black flex items-center justify-center flex-col">
          <img src={logo} alt="logo" className="w-28 drop-shadow-lg" />
          <span className="text-2xl text-white mt-2">Lms Portal</span>
        </div>
      </form>
    </div>
  );
}

export default Signup;


