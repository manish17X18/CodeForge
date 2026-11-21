const express=require('express');
const router=express.Router();
const {addProblem,fetchAllProblems}=require('../controllers/Problem');

const {login,signup,logout}=require('../controllers/auth/auth');
const {auth,isAdmin,isUser}=require('../middleware/auth');
const {OTP}=require('../utils/Otp')

// const {runCode}=require('../controllers/userCode/run');
const {run_Compile}=require('../controllers/userCode/run_Compile');

router.get('/isUser',auth,isUser)
router.get('/isAdmin',auth,isAdmin)

router.post('/admin/addProblem',auth,isAdmin,addProblem);
router.get('/problem-set',fetchAllProblems)

router.post("/login",login);
router.post('/signup',signup);
router.post('/logout',logout);
router.post('/otp',OTP)

router.post('/user/run',run_Compile);

module.exports=router