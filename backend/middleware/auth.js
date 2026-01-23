import jwt from "jsonwebtoken";

const authMiddleware = async (req, res, next) => {
    try {
        const { token } = req.headers;
        
        if (!token) {
            return res.status(401).json({ success: false, message: "Not Autherized Login Again" });
        }

        const token_decode = jwt.verify(token, process.env.JWT_SECRET);
        
        req.userId = token_decode.id;
        next();
    } catch (error) {
        console.log("Error in authMiddleware:- ",error.message);
        return res.status(500).json({ success: false, message: "Something went wrong" });
    }
}

export default authMiddleware;