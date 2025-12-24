export const isSuperAdmin = async (req, res, next) => {
    try {
        // Check if user exists (set by authentication middleware)
        if (!req.user) {
            return res.status(401).json({
                message: "Authentication required. Please login first.",
                success: false
            });
        }

        // Check if user is superadmin
        if (req.user.role === 'superadmin') {
            return next(); // ✅ User is superadmin, proceed
        }

        // User is authenticated but not superadmin
        return res.status(403).json({
            message: "Access denied. Only Super Administrators can access this resource.",
            success: false
        });

    } catch (err) {
        console.error("Super Admin middleware error:", err);
        return res.status(500).json({
            message: "Internal server error",
            success: false,
            error: err.message
        });
    }
};
