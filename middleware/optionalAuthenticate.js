import jwt from "jsonwebtoken";

const optionalAuthenticate = async (req, res, next) => {
    try {
        const token = req.cookies.token;

        if (!token) {
            req.id = null;
            req.user = null;
            return next();
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (!decoded) {
            req.id = null;
            req.user = null;
            return next();
        }

        req.id = decoded.id;
        next();
    } catch (error) {
        req.id = null;
        req.user = null;
        next();
    }
};

export default optionalAuthenticate;
