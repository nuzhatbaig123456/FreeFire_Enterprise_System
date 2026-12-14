
function isAuthenticated(req, res, next) {
    if (!req.session || !req.session.user) {
        return res.status(401).json({
            success: false,
            message: "Please login first"
        });
    }

    next();
}

function allowRoles(...roles) {
    return (req, res, next) => {
        if (!req.session || !req.session.user) {
            return res.status(401).json({
                success: false,
                message: "Please login first"
            });
        }

        if (!roles.includes(req.session.user.role)) {
            return res.status(403).json({
                success: false,
                message: "Access denied"
            });
        }

        next();
    };
}

function checkBranchAccess(req, res, next) {
    const user = req.session?.user;

    if (!user) {
        return res.status(401).json({
            message: "Please login first"
        });
    }

    if (user.role === "super_admin") {
        return next();
    }

    const requestedBranch = Number(
        req.params.branchId || req.body.branch_id || req.query.branch_id
    );

    if (requestedBranch !== Number(user.branch_id)) {
        return res.status(403).json({
            message: "You cannot access another branch"
        });
    }

    next();
}

module.exports = {
    isAuthenticated,
    allowRoles,
    checkBranchAccess
};
