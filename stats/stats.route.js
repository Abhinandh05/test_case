import express from "express";
import isAuthenticated from "../middleware/isAuthenticated.js";
import { isAdmin } from "../middleware/isAdmin.js";
import { getDashboardStats } from "./stats.controller.js";

const router = express.Router();

router.get("/dashboard", isAuthenticated, isAdmin, getDashboardStats);

export default router;
