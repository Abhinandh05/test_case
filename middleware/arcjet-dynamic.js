// import arcjet, { tokenBucket, detectBot, shield } from "@arcjet/node";
//
// const aj = arcjet({
//     key: process.env.ARCJET_KEY,
//     rules: [shield({ mode: "LIVE" })],
// });
//
// // Create different protection levels based on user type
// export const getUserProtection = (userTier = "free") => {
//     const limits = {
//         free: { refillRate: 5, capacity: 20 },
//         premium: { refillRate: 20, capacity: 100 },
//         enterprise: { refillRate: 100, capacity: 500 },
//     };
//
//     const config = limits[userTier] || limits.free;
//
//     return aj.withRule(
//         detectBot({ mode: "LIVE", allow: [] }),
//         tokenBucket({
//             mode: "LIVE",
//             refillRate: config.refillRate,
//             interval: "1m",
//             capacity: config.capacity,
//         })
//     );
// };
//
// // Usage in middleware
// export const dynamicRateLimitMiddleware = async (req, res, next) => {
//     try {
//         // User tier: "free" or "premium"
//         const userTier = req.user?.tier || "free";
//
//         // Select FREE tokenBucket rules
//         const protection = getUserProtection(userTier);
//
//         // Pass userId (important for per-user limits)
//         const decision = await protection.protect(req, {
//             userId: req.user?.id || "anonymous"
//         });
//
//         if (decision.isDenied()) {
//             return res.status(429).json({
//                 success: false,
//                 message: `Too many requests for ${userTier} users.`,
//                 tier: userTier
//             });
//         }
//
//         // Add free rate-limit headers
//         res.setHeader("X-RateLimit-Tier", userTier);
//         res.setHeader("X-RateLimit-Remaining", decision.reason?.remaining ?? "N/A");
//
//         next();
//     } catch (error) {
//         console.error("Dynamic rate limit error:", error);
//         next(); // fail-open for safety
//     }
// };