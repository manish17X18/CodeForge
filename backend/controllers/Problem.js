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

//fetch all problems
exports.fetchAllProblems=async (req,res)=>{
    try {
        const page=parseInt(req.query.page)||1;
        const limit=parseInt(req.query.limit)||20;
        const skip=(page-1)*limit;

        const problems=await Problem.find().sort({ problemNumber: 1 }).skip(skip).limit(limit);
        const totalProblems = await Problem.countDocuments();
        const totalPages=Math.ceil(totalProblems/limit);
        return res.status(200).json({
            success:true,
            allProblems:problems,
            currentPage:page,
            totalPages,
            hasNextPage:page<totalPages,
            message:"All Problems fetched successfully"
        })
    } catch (error) {
        return res.status(500).json({
            success:false,
            error:error.message,
            message:"Unable to fetch Problems"
        })
    }
}


//delete problem with wrt to problemNumber and make the all the below questions with problemNumber greater than the deleted problemNumber to be decremented by 1

//update a problem wrt to problemNumber