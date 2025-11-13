import React, { useState } from "react";
import logo from "../assets/logo.png";
import google from "../assets/google.jpg";
import { IoEyeOutline, IoEye } from "react-icons/io5";
import { useNavigate, Link } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import { serverUrl } from "../axios/server";
import { toast } from "react-toastify";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../../utils/firebase";

function Login() {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogin = async () => {
    setLoading(true);
    try {
      const result = await axios.post(
        serverUrl + "/api/auth/login",
        { email, password },
        { withCredentials: true } // ✅ fixed spelling
      );
      dispatch(setUserData(result.data));
      toast.success("Login successfully");
      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false); // ✅ always turn off
    }
  }


  
const googleLogin =async  ()=>{
  try {  
    const response = await signInWithPopup(auth,provider)
let user = response.user
let name = user.displayName
let email = user.email
let role = ""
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
            <h1 className="font-semibold text-black text-2xl">welcome back</h1>
            <h2 className="text-[#999797] text-[18px] mb-3">
              Login to your account
            </h2>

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
                placeholder="Enter Your Password"
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                className="border w-full h-[40px] border-[#e7e6e6] text-[15px] px-[20px] rounded-md focus:outline-none focus:ring-2 focus:ring-black/30 pr-10"
              />
              <button
                type="button"
                aria-label={show ? "Hide password" : "Show password"}
                className="absolute w-[20px] h-[20px] right-[5%] bottom-[10%] cursor-pointer"
                onClick={() => setShow((p) => !p)}
              >
                {show ? <IoEye /> : <IoEyeOutline />}
              </button>
            </div>

            {/* Login button */}
            <button
              type="submit"
              className="w-[80%] h-[40px] mt-3 cursor-pointer bg-black text-white rounded-2xl hover:bg-black/90 transition-colors"
              disabled={loading}
              onClick={handleLogin}
            >
              {loading ? <ClipLoader size={30} color="white" /> : "Login"}
            </button>

            {/* Forgot password link */}
            <p className="text-sm text-[#6f6f6f] mt-2">
              <button
                type="button"
                className="underline text-black hover:text-black/80"
                onClick={()=>navigate("/forget")}
              >
                Forgot your password?
              </button>
            </p>


            <div className="w-[80%] flex items-center gap-2 mt-3">
              <div className="w-[25%] h-[1px] bg-[#c4c4c4]" />
              <div className="w-[50%] text-[15px] text-[#6f6f6f] flex items-center justify-center">
                Or continue
              </div>
              <div className="w-[25%] h-[1px] bg-[#c4c4c4]" />
            </div>

           
            <button
              type="button"
              aria-label="Continue with Google"
              className="w-[80%] h-[44px] mt-2 bg-white border border-[#e7e6e6] rounded-lg flex items-center justify-center gap-3 hover:border-black/60 active:scale-[.99] transition"
              onClick={googleLogin}
            >
              <img src={google} alt="Google" className="w-[22px] h-[22px] object-contain" />
              <span className="text-[15px] text-neutral-700 font-medium">
                Continue with Google
              </span>
            </button>

            {/* Signup link */}
            <p className="text-[#6f6f6f] text-sm mt-2">
              Don’t have an account?{" "}
              <Link to="/signup" className="underline text-black hover:text-black/80">
                Create one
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

export default Login;
