const jwt=require('jsonwebtoken');

exports.auth=async(req,res,next)=>{
    try {
        const token=req.body?.token||req.cookies?.token|| req.headers.authorization?.replace(/^Bearer\s+/i, '');
        console.log(token)
        if(!token){
            return res.status(401).json({ message: 'Access denied. No token provided.' });
        }

        try {
            const decodedPayload=jwt.verify(token,process.env.SECRET_KEY)
            req.user=decodedPayload;
        } catch (error) {
            return res.status(401).json({
                success: false,
                message: "Token is invalid"
            })
        }
        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            error:"Token is not provided",
            message: error.message
        })
    }
}

exports.isAdmin=async(req,res,next)=>{
    try {
        if(req.user.role!=="admin"){
            return res.status(401).json({
                success: false,
                message: "You are not Admin"
            })
        }
        next();
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Admin Role can't be verified"
        })
    }
}

exports.isUser=async(req,res,next)=>{
    try {
        if(req.user.role!=="user"){
            return res.status(401).json({
                success: false,
                message: "You are not User"
            })
        }
        next();
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "User Role can't be verified"
        })
    }
}