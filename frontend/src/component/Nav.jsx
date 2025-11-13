import React, { useState } from "react";
import nav from "../assets/logo.png";
import { IoPersonCircle } from "react-icons/io5";
import { GiHamburgerMenu, GiSplitCross } from "react-icons/gi";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { serverUrl } from "../axios/server"
import { setUserData } from "../redux/userSlice";
import { toast } from "react-toastify";

function Nav() {
  const { userData } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [show, setShow] = useState(false);        // desktop avatar dropdown
  const [mobileMenu, setMobileMenu] = useState(false); // mobile panel toggle

  const handleLogout = async () => {
    try {
      await axios.get(serverUrl + "/api/auth/logout", { withCredentials: true });
      dispatch(setUserData(null));
      toast.success("Logout Successfully");
      setShow(false);
      setMobileMenu(false);
      navigate("/login");
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Logout failed");
    }
  };

  const initial = (userData?.name?.[0] || userData?.email?.[0] || "U").toUpperCase();
  const isEducator = userData?.role === "educator";

  return (
    <div className="fixed top-0 left-0 w-full h-[70px] flex items-center justify-between px-5 sm:px-8 bg-neutral-800/90 backdrop-blur-md border-b border-white/10 z-50">
      {/* Left: Logo */}
      <div className="flex items-center gap-3">
        <img
          src={nav}
          alt="logo"
          className="w-[44px] sm:w-[60px] rounded-2xl border border-white/40 hover:scale-105 duration-200 cursor-pointer"
        />
        <h1 className="text-white text-lg sm:text-xl font-semibold tracking-wide"></h1>
      </div>

      {/* Right (desktop, lg+) */}
      <div className="relative items-center gap-4 hidden lg:flex">
        {!userData && (
          <IoPersonCircle className="w-[45px] h-[45px] fill-white hover:fill-gray-300 transition-all duration-200 cursor-pointer" />
        )}

        {userData && (
          <div
            className="w-[50px] h-[50px] rounded-full text-white flex items-center justify-center text-[20px] border-2 bg-black border-white cursor-pointer"
            title={userData?.name || userData?.email}
            onClick={() => setShow((s) => !s)}
          >
            {initial}
          </div>
        )}

        {/* Educator-only */}
        {userData && isEducator && (
          <span
            className="px-5 py-2 rounded-xl border border-white/20 bg-gradient-to-r from-[#0f0f0f] to-[#1a1a1a] text-white hover:scale-105 hover:border-white/40 transition-all duration-300 shadow-[0_0_10px_rgba(255,255,255,0.05)] cursor-pointer"
            onClick={() => navigate("/dashboard")} // optional nav
          >
            Dashboard
          </span>
        )}

        {userData ? (
          <span
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#ffffff] to-[#dcdcdc] text-black font-medium hover:scale-105 transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.2)] cursor-pointer"
            onClick={handleLogout}
          >
            Logout
          </span>
        ) : (
          <span
            className="px-5 py-2 rounded-xl bg-white/10 text-white border border-white/20 hover:bg-white/20 hover:scale-105 transition-all duration-300 shadow-[0_0_10px_rgba(255,255,255,0.05)] cursor-pointer"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        )}

        {/* Desktop dropdown under avatar */}
        {userData && show && (
   <div className="absolute top-[110%] right-0 flex flex-col items-start gap-2 w-44 rounded-lg border border-white/20 bg-white/95 text-black shadow-lg p-3">
    <span
    className="w-full hover:bg-black hover:text-white rounded-md px-3 py-2 cursor-pointer"
      onClick={() => { setShow(false); navigate("/profile"); }}
   >
      My Profile
   </span>
    <span
      className="w-full hover:bg-black hover:text-white rounded-md px-3 py-2 cursor-pointer"
     onClick={() => { setShow(false); navigate("/courses"); }}
   >
      My Courses
     </span>
   </div>
 )}

      </div>

      {/* Mobile: hamburger / cross */}
      <div className="lg:hidden text-white cursor-pointer">
        {mobileMenu ? (
          <GiSplitCross
            className="w-[28px] h-[28px] hover:scale-110 transition-transform duration-200"
            onClick={() => setMobileMenu(false)}
            aria-label="Close menu"
          />
        ) : (
          <GiHamburgerMenu
            className="w-[28px] h-[28px] hover:scale-110 transition-transform duration-200"
            onClick={() => setMobileMenu(true)}
            aria-label="Open menu"
          />
        )}
      </div>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 top-[70px] bg-neutral-900/95 lg:hidden z-40 transition-opacity duration-300 ${
          mobileMenu ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setMobileMenu(false)}
      />

      {/* Mobile panel */}
      <div
        className={`fixed inset-x-0 top-[70px] lg:hidden z-50 transition-all duration-300 ${
          mobileMenu ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-3 pointer-events-none"
        }`}
      >
        <div className="min-h-[calc(100vh-70px)] bg-neutral-900/95 flex flex-col items-center justify-center gap-6">
          {/* Avatar */}
          <div className="w-10 h-10 rounded-full border border-white/70 text-white flex items-center justify-center">
            {userData ? initial : <IoPersonCircle className="w-6 h-6" />}
          </div>

          {/* Pills */}
          {userData ? (
            <div className="flex flex-col gap-3 w-[60%] max-w-[240px]">
              <span
                className="w-full text-center text-white border border-white/70 rounded-md px-4 py-2 cursor-pointer hover:bg-white/10 transition"
                onClick={() => { setMobileMenu(false); navigate("/profile"); }}
              >
                My Profile
              </span>
              <span
                className="w-full text-center text-white border border-white/70 rounded-md px-4 py-2 cursor-pointer hover:bg-white/10 transition"
                onClick={() => { setMobileMenu(false); navigate("/courses"); }}  // optional
              >
                My Courses
              </span>
              {isEducator && (
                <span
                  className="w-full text-center text-white border border-white/70 rounded-md px-4 py-2 cursor-pointer hover:bg-white/10 transition"
                  onClick={() => { setMobileMenu(false); navigate("/dashboard"); }}
                >
                  Dashboard
                </span>
              )}
              <span
                className="w-full text-center text-white border border-red-500 rounded-md px-4 py-2 cursor-pointer hover:bg-red-600/90 hover:border-red-600 transition"
                onClick={handleLogout}
              >
                Logout
              </span>
            </div>
          ) : (
            <div className="flex flex-col gap-3 w-[60%] max-w-[240px]">
              <span
                className="w-full text-center text-white border border-white/70 rounded-md px-4 py-2 cursor-pointer hover:bg-white/10 transition"
                onClick={() => { setMobileMenu(false); navigate("/login"); }}
              >
                Login
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Nav;
