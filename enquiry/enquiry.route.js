import express from "express";
import {
    submitEnquiry,
    getAllEnquiries,
    getEnquiryById,
    updateEnquiry,
    deleteEnquiry,
    getEnquiryStats,
    getEnquiryTrend,
} from "./enquiry.controller.js";
import isAuthenticated from "../middleware/isAuthenticated.js";
import { isAdmin } from "../middleware/isAdmin.js";

const router = express.Router();

// Public route - Anyone can submit an enquiry
router.post("/", submitEnquiry);

// Admin/Sales routes - Require authentication and appropriate role
router.get("/stats", isAuthenticated, isAdmin, getEnquiryStats);
router.get("/trend", isAuthenticated, isAdmin, getEnquiryTrend);
router.get("/", isAuthenticated, isAdmin, getAllEnquiries);
router.get("/:id", isAuthenticated, isAdmin, getEnquiryById);
router.put("/:id", isAuthenticated, isAdmin, updateEnquiry);
router.delete("/:id", isAuthenticated, isAdmin, deleteEnquiry);

export default router;
