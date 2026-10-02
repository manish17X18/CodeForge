const User = require('../../schemas/User');
const OTPSchema = require('../../schemas/Otp');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();

exports.signup = async (req, res) => {
    try {
        const { firstName,lastName, email, password, confirmPassword, otp,role } = req.body;

        if (!firstName || !lastName || !email || !password || !confirmPassword || !otp) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }

        const user = await User.findOne({ email });
        if (user) {
            return res.status(403).json({
                success: false,
                message: "User Already Registerd"
            })
        }

        const sentOtp = await OTPSchema.findOne({ email }).sort({ _id: -1 }).limit(1);
        if (otp !== sentOtp.otp) {
            return res.status(403).json({
                success: false,
                message: "OTP did not match"
            })
        }

        if (password !== confirmPassword) {
            return res.status(403).json({
                success: false,
                message: "Passwords did not match"
            })
        }

        let hashedPassword = null;
        try {
            hashedPassword = await bcrypt.hash(password, 10);
        } catch (error) {
            console.log(error);
            return res.status(500).json({
                success: false,
                message: "Error while hashing password",
                error: error.message
            })
        }

        const newUser = await User.create({
            firstName,
            lastName,
            email,
            password: hashedPassword,
            otp,
            image: `https://api.dicebear.com/6.x/initials/svg?seed=${firstName} ${lastName}`,
            role
        })

        return res.status(200).json({
            success: true,
            message: "User Created Successfully"
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Error while Creating User",
            error: error.message
        })
    }
}

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ success: false, message: "User Not created Account" });
        }

        let token = null;

        if (await bcrypt.compare(password, user.password)) {
            const payload = {
                firstName:user.firstName,
                lastName:user.lastName,
                email: user.email,
                userId: user._id,
                role: user.role,
            }
            const secretKey = process.env.SECRET_KEY;
            token = jwt.sign(payload, secretKey, { expiresIn: '3h' });
            user.password = undefined;
            user.token = token;

            const options={
                expires:new Date(Date.now()+30000),
                httpOnly:true,
            }

            res.cookie("token",token,options).status(200).json({
                success:true,   
                token,
                user,
                message:"Logged in successfully",
            })
        }
        else {
            return res.status(403).json({
                success: false,
                message: "Password is Incorrect"
            })
        }
        
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Error while Login",
            error: error.message
        })
    }
}

exports.logout=async(req,res)=>{
    try {
        const {token,email}=req.body||req.cookie|| req.headers.authorization?.replace(/^Bearer\s+/i, '');
        const user=await User.findOne({email});
        user.token=undefined;
        console.log("Token: ",user.token)
        return res.status(200).json({
            success:true,
            message:"Logged Out Successfully"
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Error While Logging Out",
            error:error.message
        })
    }
}