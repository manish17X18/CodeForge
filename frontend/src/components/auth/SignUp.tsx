import { useState } from 'react'
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { useForm } from 'react-hook-form'
import {useNavigate} from 'react-router-dom'
import toast from 'react-hot-toast';
import axios from 'axios'

type signUpData={
  firstName:string,
  lastName:string,
  email:string,
  password:string,
  confirmPassword:string,
}

const SignUp = () => {
  const[showPassword,setShowPassword]=useState(false)
  const [showConfirmPassword,setShowConfirmPassword]=useState(false)
  const navigate=useNavigate()

  const {
    register,
    handleSubmit,
    formState:{errors}
  }=useForm<signUpData>();

  const dataSubmit=async (data:signUpData)=>{
    if(data.password!==data.confirmPassword){
      toast.error("Passwords Do not match");
    }
    navigate('/otp-verification',{
      state:{data}
    })
    try {
      await axios.post('https://mini-leetcode-91v0.onrender.com/api/v1/otp',{email:data.email})
    } catch (error) {
      if(axios.isAxiosError(error)){
        toast.error(error?.response?.data?.message)
        navigate('/sign-in')
        return;
      }
    }
    navigate('/otp-verification',{
      state:{data}
    })
  }

  return (
    <div className="min-h-screen bg-richblack-900 px-4 py-10 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-md items-center justify-center">

        <div className="w-full rounded-2xl border border-white/10 bg-richblack-800 p-6 shadow-2xl sm:p-8">

          {/* Heading */}
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold tracking-tight text-white">
              Create your account
            </h1>

            <p className="mt-2 text-sm text-richblack-300">
              Join Code<span className="text-violet-500">Forge</span> and start solving.
            </p>
            <p className="text-md text-green-500 animate-pulse mt-4">
              Enter a valid email address
            </p>
          </div>

          <form onSubmit={handleSubmit(dataSubmit)} className="space-y-5">

            {/* First Name */}
            <div>
              <p className="mb-2 text-sm font-medium text-richblack-200">
                First Name
              </p>

              <input
                type='text'
                {...register('firstName',
                  {
                    required:true,
                    minLength:{value:3,message:"Min Length should be 5"}
                  }
                )}
                className="w-full rounded-lg border border-white/10 bg-richblack-900 px-4 py-3 text-sm text-white outline-none transition placeholder:text-richblack-500 focus:border-violet-500"
              />

              {errors.firstName && (
                <p className="mt-1.5 text-xs text-red-400">
                  {errors.firstName.message || "This field is required"}
                </p>
              )}
            </div>

            {/* Last Name */}
            <div>
              <p className="mb-2 text-sm font-medium text-richblack-200">
                Last Name
              </p>

              <input
                type='text'
                {...register('lastName',
                  {
                    required:true,
                  }
                )}
                className="w-full rounded-lg border border-white/10 bg-richblack-900 px-4 py-3 text-sm text-white outline-none transition focus:border-violet-500"
              />

              {errors.lastName && (
                <p className="mt-1.5 text-xs text-red-400">
                  {errors.lastName.message || "This field is required"}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <p className="mb-2 text-sm font-medium text-richblack-200">
                Email
              </p>

              <input
                type='text'
                {...register('email',
                  {
                    required:true,
                  }
                )}
                className="w-full rounded-lg border border-white/10 bg-richblack-900 px-4 py-3 text-sm text-white outline-none transition focus:border-violet-500"
              />

              {errors.email && (
                <p className="mt-1.5 text-xs text-red-400">
                  {errors.email.message || "This field is required"}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <p className="mb-2 text-sm font-medium text-richblack-200">
                Password
              </p>

              <div className="relative">
                <input
                  type={`${showPassword ? 'text' : 'password'}`}
                  {...register('password',
                    {
                      required:true,
                    }
                  )}
                  className="w-full rounded-lg border border-white/10 bg-richblack-900 px-4 py-3 pr-11 text-sm text-white outline-none transition focus:border-violet-500"
                />

                <div className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-richblack-400 transition hover:text-violet-400">
                  {
                    showPassword
                      ? (<FaEyeSlash onClick={()=>setShowPassword((prev)=>!prev)}/>)
                      : (<FaEye onClick={()=>setShowPassword((prev)=>!prev)}/>)
                  }
                </div>
              </div>

              {errors.password && (
                <p className="mt-1.5 text-xs text-red-400">
                  {errors.password.message || "This field is required"}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <p className="mb-2 text-sm font-medium text-richblack-200">
                Confirm Password
              </p>

              <div className="relative">
                <input
                  type={`${showConfirmPassword ? 'text' : 'password'}`}
                  {...register('confirmPassword',
                    {
                      required:true,
                    }
                  )}
                  className="w-full rounded-lg border border-white/10 bg-richblack-900 px-4 py-3 pr-11 text-sm text-white outline-none transition focus:border-violet-500"
                />

                <div className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-richblack-400 transition hover:text-violet-400">
                  {
                    showConfirmPassword
                      ? (<FaEyeSlash onClick={()=>setShowConfirmPassword((prev)=>!prev)}/>)
                      : (<FaEye onClick={()=>setShowConfirmPassword((prev)=>!prev)}/>)
                  }
                </div>
              </div>

              {errors.confirmPassword && (
                <p className="mt-1.5 text-xs text-red-400">
                  {errors.confirmPassword.message || "This field is required"}
                </p>
              )}
            </div>

            {/* Submit */}
            <div className="pt-2">
              <input
                className="w-full cursor-pointer rounded-lg bg-violet-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-500/40"
                type='submit'
                value='Get OTP'
              />
            </div>

          </form>
        </div>
      </div>
    </div>
  )
}

export default SignUp