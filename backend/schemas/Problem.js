const moongose=require('mongoose');

const ProblemSchema=new moongose.Schema({
    problemNumber:{
        type:Number,
        required:true,
        unique:true
    },
    title:{
        type:String,
        required:true
    },
    score:{
        type:Number,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    testCases:[
        {
            input:{
                type:String,
                required:true
            },
            expectedOutput: {
                type: String,
                required: true
            }
        }
    ],
    difficuilty:{
        type:String,
        enum:["easy","medium","hard"]
    },
    tags:[{
        type:String,
        required:true,
    }],
    solution:{
        type:String,
        required:true,
    }
})
module.exports=moongose.model('Problem',ProblemSchema)