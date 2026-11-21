const express=require('express');
const app=express();
const database=require('./database/database')
const router=require('./routes/route')
const cookie=require('cookie-parser')
const cors=require('cors')
app.use(cors({
    origin:'https://codeforge-topaz-nu.vercel.app/',
    credentials:true
}));
app.use(express.json());
app.use(cookie())
require('dotenv').config();

const PORT=process.env.PORT||4000;

database();

app.use('/api/v1',router);

app.listen(PORT,()=>{
    console.log("App Connected to Port",PORT);
})