import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ClipLoader } from 'react-spinners'
import { serverUrl } from "../axios/server"
import { toast } from 'react-toastify'

function ForgotPassword() {
  let navigate = useNavigate()
  const [step,setStep] = useState(1)
  const [email,setEmail] = useState("")
  const [otp,setOtp] = useState("")
  const [loading,setLoading]= useState(false)
  const [newpassword,setNewPassword]= useState("")
  const [conPassword,setConpassword]= useState("")

  // STEP 1
  const handleStep1 = async (e) => {
    e.preventDefault()
    if (!email) {
      return toast.error("Email is required")
    }
    setLoading(true)
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/sendotp`,
        { email },
        { withCredentials:true }
      )
      console.log(result)
      setStep(2)
      toast.success(result.data.message)
    } catch (error) {
      console.log(error)
      toast.error(error?.response?.data?.message || "Failed to send OTP")
    } finally {
      setLoading(false)
    }
  }

  // STEP 2
  const handleStep2 = async (e) => {
    e.preventDefault()
    if (!otp) {
      return toast.error("OTP is required")
    }
    setLoading(true)
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/verifyotp`,
        { email, otp },
        { withCredentials:true }
      )
      console.log(result)
      toast.success(result.data.message)
      setStep(3)
    } catch (error) {
      console.log(error)
      toast.error(error?.response?.data?.message || "Invalid or expired OTP")
    } finally {
      setLoading(false)
    }
  }

  // STEP 3
  const handleStep3 = async (e) => {
    e.preventDefault()
    if (newpassword !== conPassword) {
      return toast.error("Password does not match")
    }
    setLoading(true)
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/resetpassword`,
        { email, password:newpassword },
        { withCredentials:true }
      )
      console.log(result)
      toast.success(result.data.message)
      navigate("/login")
    } catch (error) {
      console.log(error)
      toast.error(error?.response?.data?.message || "Failed to reset password")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      {step === 1 && (
        <div className="bg-white shadow-md rounded-xl p-8 max-w-md w-full">
          <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
            Forgot Your Password?
          </h2>

          <form className="space-y-4" onSubmit={handleStep1}>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Enter your email address
              </label>
              <input
                type="email"
                className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-[black]"
                placeholder="you@example.com"
                onChange={(e)=>setEmail(e.target.value)}
                value={email}
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[black] hover:bg-[#4b4b4b] text-white py-2 px-4 rounded-md font-medium cursor-pointer"
              disabled={loading}
            >
              {loading ? <ClipLoader size={30} color='white'/> : "Send OTP"}
            </button>
          </form>

          <div
            className="text-sm text-center mt-4 cursor-pointer"
            onClick={()=>navigate("/login")}
          >
            Back to Login
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="bg-white shadow-lg rounded-xl p-8 max-w-md w-full">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">
            Enter OTP
          </h2>

          <form className="space-y-4" onSubmit={handleStep2}>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Please enter the 4-digit code sent to your email.
              </label>
              <input
                type="text"
                className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-[black]"
                placeholder="Enter Here"
                onChange={(e)=>setOtp(e.target.value)}
                value={otp}
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[black] hover:bg-[#4b4b4b] text-white py-2 px-4 rounded-md font-medium cursor-pointer"
              disabled={loading}
            >
              {loading ? <ClipLoader size={30} color='white'/> : "Verify OTP"}
            </button>
          </form>

          <div
            className="text-sm text-center mt-4 cursor-pointer"
            onClick={()=>navigate("/login")}
          >
            Back to Login
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="bg-white shadow-lg rounded-xl p-8 max-w-md w-full">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">
            Reset Your Password
          </h2>
          <p className="text-sm text-gray-500 text-center mb-6">
            Enter a new password below to regain access to your account.
          </p>

          <form className="space-y-5" onSubmit={handleStep3}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                New Password
              </label>
              <input
                type="password"
                placeholder="Enter new password"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[black] focus:outline-none"
                onChange={(e)=>setNewPassword(e.target.value)}
                value={newpassword}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Confirm Password
              </label>
              <input
                type="password"
                placeholder="Re-enter new password"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[black] focus:outline-none"
                onChange={(e)=>setConpassword(e.target.value)}
                value={conPassword}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[black] hover:bg-[#4b4b4b] text-white py-2 rounded-md font-medium"
              disabled={loading}
            >
              {loading ? <ClipLoader size={30} color='white'/> : "Reset Password"}
            </button>
          </form>

          <div
            className="text-center text-sm mt-4 cursor-pointer"
            onClick={()=>navigate("/login")}
          >
            Back to Login
          </div>
        </div>
      )}
    </div>
  )
}

export default ForgotPassword
