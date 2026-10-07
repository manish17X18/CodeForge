import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useForm } from 'react-hook-form'
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import axios from 'axios';
import { useNavigate } from 'react-router-dom'
import type { RootState } from '../../store/store'
import { login } from '../../slices/Auth'
import toast from 'react-hot-toast';


type loginData = {
  email: string,
  password: string
}

type reduxData = {
  email: string,
  token: string,
}

const Login = () => {
  const { user,token } = useSelector((state: RootState) => state.auth)
  const isAuthenticated=!!user && !!token;
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<loginData>()

  const submitHandler = async (data: loginData) => {
    try {
      const response = await axios.post('http://localhost:5000/api/v1/login', {
        email: data.email,
        password: data.password
      })

      const { token, user } = response.data;
      localStorage.setItem("token",token);
      localStorage.setItem("user",JSON.stringify(user));

      dispatch(login({ user, token }))
      navigate(`/home/${user.firstName}-${user.lastName}`)
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error?.response?.data?.message)
        return;
      }
    }
  }

  return (
    <div className="min-h-screen bg-richblack-900 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-md items-center justify-center">

        <div className="w-full rounded-2xl border border-white/10 bg-richblack-800 p-6 shadow-2xl shadow-black/30 sm:p-8">

          {/* Header */}
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-600/10 ring-1 ring-violet-500/20">
              <span className="text-xl font-bold text-violet-400">
                CF
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Welcome back
            </h1>

            <p className="mt-2 text-sm text-richblack-400">
              Login to continue to{" "}
              <span className="font-medium text-violet-400">
                CodeForge
              </span>
            </p>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit(submitHandler)}
            className="space-y-5"
          >

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-medium text-richblack-100">
                Email
              </label>

              <input
                type="text"
                placeholder="Enter your email"
                {...register('email', {
                  required: true,
                })}
                className="w-full rounded-xl border border-white/10 bg-richblack-900 px-4 py-3 text-sm text-white outline-none transition placeholder:text-richblack-500 hover:border-white/20 focus:border-violet-500/70 focus:ring-2 focus:ring-violet-500/10"
              />

              {errors.email && (
                <p className="mt-2 text-xs text-red-400">
                  This field is required
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-medium text-richblack-100">
                Password
              </label>

              <div className="relative">
                <input
                  type={`${showPassword ? 'text' : 'password'}`}
                  placeholder="Enter your password"
                  {...register('password', {
                    required: true,
                  })}
                  className="w-full rounded-xl border border-white/10 bg-richblack-900 px-4 py-3 pr-12 text-sm text-white outline-none transition placeholder:text-richblack-500 hover:border-white/20 focus:border-violet-500/70 focus:ring-2 focus:ring-violet-500/10"
                />

                <div className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-richblack-400 transition-colors hover:text-violet-400">
                  {
                    showPassword
                      ? (
                        <FaEyeSlash
                          onClick={() => setShowPassword((prev) => !prev)}
                        />
                      )
                      : (
                        <FaEye
                          onClick={() => setShowPassword((prev) => !prev)}
                        />
                      )
                  }
                </div>
              </div>

              {errors.password && (
                <p className="mt-2 text-xs text-red-400">
                  This field is required
                </p>
              )}
            </div>

            {/* Login Button */}
            <div className="pt-2">
              <input
                type="submit"
                value={"Login"}
                className="w-full cursor-pointer rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-900/20 transition-all duration-200 hover:bg-violet-500 hover:shadow-violet-900/30 active:scale-[0.99]"
              />
            </div>

          </form>
        </div>
      </div>
    </div>
  )
}

export default Login