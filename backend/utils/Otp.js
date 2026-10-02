const otpGenerator=require('otp-generator');
const User=require('../schemas/User')
const OTP=require('../schemas/Otp')
exports.OTP=async(req,res)=>{
    try {
        const {email}=req.body

        const user=await User.findOne({email});
        if (user) {
            console.log("User Exists");
            return res.status(401).json({
                success: false,
                message: "User Exists, Try Another Account"
            })
        }

        var otp=otpGenerator.generate(6,{
            lowerCaseAlphabets:false,
            upperCaseAlphabets:false,
            specialChars:false
        })

        let result=await OTP.findOne({otp});
        while(result){
            otp=otpGenerator.generate(6,{
            lowerCaseAlphabets:false,
            upperCaseAlphabets:false,
            specialChars:false
            })
            result = await OTP.findOne({ otp });
        }
        
        const payload={email,otp};
        const otpBody=await OTP.create({...payload});

        return res.status(201).json({
            success: true,
            message: "OTP Sent Successfully"
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
