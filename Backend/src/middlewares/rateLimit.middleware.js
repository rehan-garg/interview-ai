import rateLimit from "express-rate-limit"

export const authLimiter = rateLimit({
    windowMs: 15*60*1000,
    limit: 10,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many authentication attempts. Please try again later."
    }
})

export const interviewLimiter = rateLimit({
    windowMs: 15*60*1000,
    limit: 5,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many interview generation requests. Please try again later."
    }
});

module.exports = {authLimiter, interviewLimiter}