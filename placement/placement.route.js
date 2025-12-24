import express from "express";
import { createPlacement, getAllPlacements, deletePlacement } from "./placement.controller.js";
import isAuthenticated from "../middleware/isAuthenticated.js";
import { isAdmin } from "../middleware/isAdmin.js";
import { uploadImage, uploadVideo } from "../middleware/upload.js";
import multer from "multer";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// Public route to get all placements
router.route("/all").get(getAllPlacements);

// Admin routes for managing placements
router.route("/create").post(
    isAuthenticated,
    isAdmin,
    upload.fields([
        { name: "student_image", maxCount: 1 },
        { name: "video", maxCount: 1 },
    ]),
    createPlacement
);

router.route("/delete/:id").delete(isAuthenticated, isAdmin, deletePlacement);

export default router;
