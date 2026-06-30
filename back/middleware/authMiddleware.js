import jwt from 'jsonwebtoken'
import User from '../models/Visitor.js'

const authMiddleware = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        console.log("Authorization Header:", req.headers.authorization);

        if (!token) {
            return res.status(401).json({ message: "No token" })
        }
        console.log("Token:", token);

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id).select('-password');
        console.log("User:", user);
        console.log("Decoded:", decoded);
        if (!user) {
            return res.status(404).json({ message: "User Not Found" });

        }
        console.log("HEADER:", req.headers.authorization);
        console.log("TOKEN:", token);
        console.log("JWT_SECRET:", process.env.JWT_SECRET);
        req.user = user;
        next();

    } catch (error) {
        res.status(401).json({ message: "Invalid Token" })
    }
}

export default authMiddleware