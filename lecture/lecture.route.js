import express from "express";
import isAuthenticated from "../middleware/isAuthenticated.js";
import { createLecture, editLecture, getCourseLecture, getLectureById, removeLecture, getAllLectures, reorderLectures, renameSection, deleteSection } from "./lecture.controller.js";
import { uploadVideo } from "../middleware/upload.js";
import { isAdmin } from "../middleware/isAdmin.js";
import { editLimiter } from "../middleware/rateLimit.js";


const router = express.Router();

// Order matters! 
// /lecture (POST) for create
router.route("/lecture").post(isAuthenticated, uploadVideo.single("videoFile"), isAdmin, editLimiter, createLecture);

// /lecture (GET) for listing all lectures (New)
router.route("/lecture").get(isAuthenticated, isAdmin, getAllLectures);

// Reorder lectures (drag and drop)
router.route("/lecture/reorder").put(isAuthenticated, isAdmin, reorderLectures);

// Section (folder) management
router.route("/:courseId/section/rename").put(isAuthenticated, isAdmin, renameSection);
router.route("/:courseId/section/delete").post(isAuthenticated, isAdmin, deleteSection);

router.route("/:courseId/lecture").get(isAuthenticated, getCourseLecture);

router.route("/:courseId/lecture/:lectureId").put(isAuthenticated, uploadVideo.single("videoFile"), isAdmin, editLimiter, editLecture);

router.route("/lecture/:lectureId").delete(isAuthenticated, isAdmin, removeLecture);

router.route("/lecture/:lectureId").get(isAuthenticated, isAdmin, getLectureById);

export default router;