const express=require('express');
const router=express.Router();
const {addProblem,fetchAllProblems}=require('../controllers/Problem');

const {login,signup,logout}=require('../controllers/auth/auth');
const {auth,isAdmin,isUser}=require('../middleware/auth');
const {OTP}=require('../utils/Otp')

router.get('/isUser',auth,isUser)
router.get('/isAdmin',auth,isAdmin)

router.post('/admin/addProblem',auth,isAdmin,addProblem);
router.get('/problem-set',fetchAllProblems)

router.post("/login",login);
router.post('/signup',signup);
router.post('/logout',logout);
router.post('/otp',OTP)

module.exports=router