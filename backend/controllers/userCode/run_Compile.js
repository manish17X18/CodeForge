require('dotenv').config();
exports.run_Compile = async (req, res) => {
    try {
        //recieve the code-> convert it into exec c++ file-> create a temp directory-> compile the code-> return the output-> delete the temp directory
        const { code } = req.body;
        // console.log(code)
        if (typeof code !== "string" || !code.trim()) {
            return res.status(400).json({
                status: "INVALID_CODE",
                error: "Please provide valid C++ code"
            });
        }
        const response=await fetch(
            `${process.env.JUDGE0_URL}/submissions?wait=true&base64_encoded=true`,
            {
                method:"POST",
                headers:{
                    "Content-Type":"application/json",
                    "X-Auth-Token":process.env.JUDGE0_AUTH_TOKEN
                },
                body:JSON.stringify({
                    source_code:Buffer.from(code,"utf-8").toString("base64"),
                    language_id:54
                })
            }
        );
        console.log(response)
        
        const result=await response.json();

        if (!response.ok) {
            return res.status(502).json({
                status: "JUDGE0_ERROR",
                error: result.message || "Judge0 request failed"
            });
        }
        console.log(result)
        
        return res.status(200).json({
            status:result.status?.description,
            output:Buffer.from(result?.stdout||"","base64").toString("utf-8"),
            error:Buffer.from(result.stderr||result.compile_output||"","base64").toString("utf-8"),
            time:result.time,
            memory:result.memory
        })
    } catch (error) {
        console.error("Error in run_Compile:", error);
        return res.status(500).json({
            status: "INTERNAL_SERVER_ERROR",
            error: "An unexpected error occurred while compiling the code."
        });
    }
}