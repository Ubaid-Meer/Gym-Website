export const adminMiddleware = (req, res, next) => {

    if (!req.user) {
        return res.status(401).json({
            message: "Unauthorized - login required"
        });
    }

    if (req.user.role !== "admin") {
        return res.status(403).json({
            message: "Access Denied -- Admin Only"
        });
    }

    next();
};