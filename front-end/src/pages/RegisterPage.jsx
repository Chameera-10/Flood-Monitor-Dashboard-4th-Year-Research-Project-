import React, { useState } from 'react'
import bgImage from '../assets/chat4.png'
import logo from '../assets/Logo.png'
import { useNavigate } from "react-router-dom";

const Register = () => {

  const navigate = useNavigate();

  
  const [password, setPassword] = useState('');

  
  const getPasswordStrength = () => {

    if (password.length === 0) {
      return {
        text: '',
        width: '0%',
        color: 'bg-transparent',
      }
    }

    if (password.length < 5) {
      return {
        text: 'Weak',
        width: '30%',
        color: 'bg-red-500',
      }
    }

    if (password.length < 8) {
      return {
        text: 'Medium',
        width: '60%',
        color: 'bg-yellow-400',
      }
    }

    return {
      text: 'Strong',
      width: '100%',
      color: 'bg-green-400',
    }
  }

  const strength = getPasswordStrength();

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

        
        <div className="relative z-10 flex items-center gap-20 h-full px-8 md:px-20">

          
          <div className="w-full max-w-xl text-white">

            
            <div className="flex items-center gap-4 mb-2 ">

              <img
                src={logo}
                alt="logo"
                className="w-20 h-20 object-contain"
              />

              <p className="uppercase tracking-[6px] text-sm font-semibold text-white/80">
                Welcome
              </p>

            </div>

           
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-5">
              Create Account
            </h1>

           
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
              Join us and help make <br />
              communities safer.
            </p>

          </div>

          
          <div className="w-full max-w-[700px]">

            <div className="bg-[#071a31]/60 backdrop-blur-xl border border-white/10 rounded-[26px] p-7 shadow-2xl">

              <form
                className="space-y-5"
                autoComplete="off"
              >

                
                <div className="grid grid-cols-2 gap-5">

                  
                  <div>

                    <label className="block text-white text-sm mb-2">
                      Full Name
                    </label>

                    <input
                      type="text"
                      autoComplete="off"
                      placeholder="Enter your full name"
                      className="w-full bg-[#0b2340]/80 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/35 outline-none focus:border-blue-500"
                    />

                  </div>

                  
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

                </div>

                
                <div className="grid grid-cols-2 gap-5">

                  
                  <div>

                    <label className="block text-white text-sm mb-2">
                      Phone Number
                    </label>

                    <input
                      type="text"
                      autoComplete="off"
                      placeholder="Enter your phone number"
                      className="w-full bg-[#0b2340]/80 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/35 outline-none focus:border-blue-500"
                    />

                  </div>

                  
                  <div>

                    <label className="block text-white text-sm mb-2">
                      Role
                    </label>

                    <select
                      className="w-full bg-[#0b2340]/80 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500"
                    >
                      <option>Select your role</option>
                      <option>Admin</option>
                      <option>User</option>
                      <option>Manager</option>
                    </select>

                  </div>

                </div>

                
                <div className="grid grid-cols-2 gap-5">

                  
                  <div>

                    <label className="block text-white text-sm mb-2">
                      Password
                    </label>

                    <div className="relative">

                      <input
                        type="password"
                        autoComplete="new-password"
                        placeholder="Create a password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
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

                  
                  <div>

                    <label className="block text-white text-sm mb-2">
                      Confirm Password
                    </label>

                    <div className="relative">

                      <input
                        type="password"
                        autoComplete="new-password"
                        placeholder="Confirm your password"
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

                </div>

                
                <div>

                  <div className="flex items-center justify-between mb-2">

                    <p className="text-white text-sm">
                      Password Strength
                    </p>

                    <span className="text-sm font-medium text-white">
                      {strength.text}
                    </span>

                  </div>

                  <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">

                    <div
                      className={`h-full rounded-full transition-all duration-500 ${strength.color}`}
                      style={{ width: strength.width }}
                    />

                  </div>

                </div>

                
                <label className="flex items-center gap-3 text-white/80 text-sm">

                  <input
                    type="checkbox"
                    className="accent-blue-600"
                  />

                  I agree to the Terms & Conditions and Privacy Policy

                </label>

                
                <button
                  type="submit"
                  className="w-full bg-[#1f5eff] hover:bg-[#2e6bff] transition-all duration-300 rounded-xl py-3 text-white font-semibold text-base shadow-lg shadow-blue-700/30"
                >
                  Create Account
                </button>

                
                <p className="text-center text-white/70 pt-1 text-sm">

                  Already have an account?

                  <button
                    type="button"
                    onClick={() => navigate("/")}
                    className="text-blue-400 ml-2 hover:text-blue-300 font-semibold"
                  >
                    Login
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

export default Register