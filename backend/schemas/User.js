const mongoose=require('mongoose');

const UserSchema=new mongoose.Schema({
    firstName:{
        type:String,
        required:true
    },
    lastName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    problemsSolved:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Problem'
    }],
    totalSubmissions:{
        type:Number,
        default:0
    },
    image:{
        type:String,
    },
    score:{
        type:Number,
        default:0
    },
    role:{
        type:String,
        enum:["user","admin"],
        default:"user"
    }
})

module.exports=mongoose.model('User',UserSchema)