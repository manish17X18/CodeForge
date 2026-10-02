const Problem=require('../schemas/Problem')

exports.addProblem=async(req,res)=>{
    try {
        const {problemNumber,title,score,description,testCases,difficuilty,tags,solution=""}=req.body
        if(!problemNumber || !title || !score || !description || !testCases || !difficuilty || !tags){
            return res.status(400).json({message:"All fields are required"})
        }

        const problem=await Problem.findOne({title})
        if(problem){
            return res.status(400).json({message:"Problem already exists"})
        }

        const newProblem=await Problem.create({
            problemNumber,
            title,
            score,
            description,
            testCases,
            difficuilty,
            tags,
            solution
        })

        res.status(201).json({message:"Problem added successfully", problem:newProblem})
    } catch (error) {
        res.status(500).json({message:"Internal server error",error:error.message})
    }
}

//delete problem with wrt to problemNumber and make the all the below questions with problemNumber greater than the deleted problemNumber to be decremented by 1

//update a problem wrt to problemNumber