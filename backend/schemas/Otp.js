const mongoose=require('mongoose');
const mailSender=require('../utils/mailSender');

const OTPSchema=new mongoose.Schema({
    email:{
        type:String,
        required:true
    },
    otp:{
        type:String,
        required:true
    },
    createdAt:{
        type:Date,
        default:Date.now,
        expires:5*60
    }
})

async function sendVerificationMail(email,otp){
    try {
        const mailResponse=await mailSender(email,"Verification mail from mini-leetcode",otp);
        console.log(mailResponse)
    } catch (error) {
        console.log("Error while verifying OTP",error)
    }
}

OTPSchema.pre('save',async function () {
    await sendVerificationMail(this.email,this.otp);
})

module.exports=mongoose.model("OTP",OTPSchema);