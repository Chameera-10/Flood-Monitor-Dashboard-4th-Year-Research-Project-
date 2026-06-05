import React from 'react'
import bgImage from '../assets/chat6.png'
import { FcGoogle } from "react-icons/fc";
import { FaMicrosoft, FaApple } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const navigate = useNavigate();

  return (

    <div className="w-full h-screen overflow-hidden">

      
      <div
        className="relative w-full h-screen overflow-hidden"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >

        
        <div className="absolute bottom-0 left-0 w-full h-32 bg-blue-500/10 blur-3xl" />

      
        <div className="relative z-10 flex items-center justify-between h-full px-8 md:px-20">

          
          <div className="max-w-2xl text-white">

            <p className="uppercase tracking-[6px] text-sm font-semibold text-white/80 mb-5">
              Welcome Back
            </p>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Real-Time Flood <br />
              Monitoring & Early <br />
              Warning System
            </h1>

            <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
              Monitor, Analyze, Predict. <br />
              Save Lives.
            </p>

          </div>

          
          <div className="w-full max-w-[390px]">

            <div className="bg-[#071a31]/60 backdrop-blur-xl border border-white/10 rounded-[26px] p-5 shadow-2xl">

              
              <h2 className="text-white text-4xl font-bold mb-1">
                Login
              </h2>

              <p className="text-white/60 mb-6 text-base">
                Sign in to your account
              </p>

             
              <form
                className="space-y-4"
                autoComplete="off"
              >

                
                <div>

                  <label className="block text-white text-sm mb-2">
                    Email Address
                  </label>

                  <input
                    type="email"
                    autoComplete="off"
                    placeholder="Enter your email"
                    className="w-full bg-[#0b2340]/80 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/35 outline-none focus:border-blue-500"
                  />

                </div>

                
                <div>

                  <label className="block text-white text-sm mb-2">
                    Password
                  </label>

                  <div className="relative">

                    <input
                      type="password"
                      autoComplete="new-password"
                      placeholder="Enter your password"
                      className="w-full bg-[#0b2340]/80 border border-white/10 rounded-xl px-4 py-3 pr-12 text-white placeholder:text-white/35 outline-none focus:border-blue-500"
                    />

                    <button
                      type="button"
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50"
                    >
                      👁
                    </button>

                  </div>

                </div>

                
                <div className="flex items-center justify-between text-sm">

                  <label className="flex items-center gap-2 text-white/80">

                    <input
                      type="checkbox"
                      defaultChecked
                      className="accent-blue-600"
                    />

                    Remember me

                  </label>

                  <button
                    type="button"
                    className="text-blue-400 hover:text-blue-300"
                  >
                    Forgot Password?
                  </button>

                </div>

                
                <button
                  type="submit"
                  onClick={() => navigate("/dashboard")}
                  className="w-full bg-[#1f5eff] hover:bg-[#2e6bff] transition-all duration-300 rounded-xl py-3 text-white font-semibold text-base shadow-lg shadow-blue-700/30"
                >
                  Login
                </button>

                
                <div className="flex items-center gap-3 py-1">

                  <div className="h-px flex-1 bg-white/10" />

                  <span className="text-white/40 text-sm">
                    or continue with
                  </span>

                  <div className="h-px flex-1 bg-white/10" />

                </div>

                
                <div className="grid grid-cols-3 gap-3">

                  
                  <button
                    type="button"
                    className="h-14 rounded-2xl bg-[#0b2340]/90 border border-white/10 flex items-center justify-center hover:border-blue-500/40 transition"
                  >
                    <FcGoogle className="text-2xl" />
                  </button>

                  
                  <button
                    type="button"
                    className="h-14 rounded-2xl bg-[#0b2340]/90 border border-white/10 flex items-center justify-center hover:border-blue-500/40 transition"
                  >
                    <FaMicrosoft className="text-white text-xl" />
                  </button>

                 
                  <button
                    type="button"
                    className="h-14 rounded-2xl bg-[#0b2340]/90 border border-white/10 flex items-center justify-center hover:border-blue-500/40 transition"
                  >
                    <FaApple className="text-white text-2xl" />
                  </button>

                </div>

              
                <p className="text-center text-white/70 pt-1 text-sm">

                  Don&apos;t have an account?

                  <button
                    type="button"
                    onClick={() => navigate("/register")}
                    className="text-blue-400 ml-2 hover:text-blue-300 font-semibold"
                  >
                    Register
                  </button>

                </p>

              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Login