import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import OtpInput from 'react-otp-input'
import { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const OtpVerification = () => {
    const location = useLocation();
    const data = location?.state?.data;

    if (!data?.email) {
        return <Navigate to="/sign-in" replace />
    }

    const [otp, setOtp] = useState('')
    const navigate = useNavigate();

    const verifyOtp = async () => {
        try {
            await axios.post('https://mini-leetcode-91v0.onrender.com/api/v1/signup', {
                firstName: data.firstName,
                lastName: data.lastName,
                email: data.email,
                password: data.password,
                confirmPassword: data.confirmPassword,
                otp: otp
            })

        } catch (error) {
            if (axios.isAxiosError(error)) {
                toast.error(error?.response?.data?.message);
                return;
            }
        }


        toast.success("User Created Successfully.Login to access the content");
        navigate('/login');

    }

    return (
        <div className="min-h-screen bg-richblack-900 px-4 py-10 text-white sm:px-6">

            <div className="flex min-h-[calc(100vh-5rem)] items-center justify-center">

                <div className="w-full max-w-md rounded-2xl border border-white/10 bg-richblack-800 p-6 text-center shadow-2xl sm:p-8">

                    {/* Heading */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold tracking-tight text-white">
                            Verify your email
                        </h1>

                        <p className="mt-3 text-sm leading-6 text-richblack-300">
                            OTP has been sent to{" "}
                            <span className="font-medium text-violet-400">
                                {data.email}
                            </span>
                        </p>
                    </div>

                    {/* OTP */}
                    <div className="mb-8 flex justify-center">
                        <OtpInput
                            value={otp}
                            onChange={setOtp}
                            numInputs={6}
                            renderSeparator={
                                <span className="mx-1 text-richblack-500">-</span>
                            }
                            renderInput={(props) =>
                                <input
                                    {...props}
                                    className="!h-12 !w-10 rounded-lg border border-white/10 bg-richblack-900 text-center text-lg font-semibold text-white outline-none transition focus:border-violet-500 sm:!h-14 sm:!w-12"
                                />
                            }
                        />
                    </div>

                    {/* Verify */}
                    <div
                        onClick={verifyOtp}
                        className="w-full cursor-pointer rounded-lg bg-violet-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
                    >
                        Verify OTP
                    </div>

                </div>
            </div>
        </div>
    )
}

export default OtpVerification