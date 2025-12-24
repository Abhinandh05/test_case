import Lecture from "../lecture/lecture.model.js";
import Course from "../course/course.model.js";
import { deleteMediaFromS3, uploadMediaToS3 } from "../utils/s3Media.js";

// Create a lecture and link to multiple courses
export const createLecture = async (req, res) => {
    try {
        const { lectureTitle, isPreviewFree, courseIds, section, subtitles } = req.body;
        const videoFile = req.file;

        if (!lectureTitle || !courseIds || courseIds.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Lecture title and at least one course ID are required!",
            });
        }

        // Parse courseIds if it's a string
        // Parse courseIds
        let parsedCourseIds = [];
        try {
            if (Array.isArray(courseIds)) {
                parsedCourseIds = courseIds;
            } else if (typeof courseIds === 'string') {
                // Check if it's likely a JSON array
                if (courseIds.trim().startsWith('[')) {
                    parsedCourseIds = JSON.parse(courseIds);
                } else {
                    // Treat as single ID if not array-like
                    parsedCourseIds = [courseIds];
                }
            }
        } catch (e) {
            console.error("Failed to parse courseIds:", e);
            parsedCourseIds = [];
        }

        // Convert all IDs to integers (handles string IDs from frontend)
        parsedCourseIds = parsedCourseIds.map(id => parseInt(id, 10)).filter(id => !isNaN(id));

        if (parsedCourseIds.length === 0) {
            return res.status(400).json({
                success: false,
                message: "At least one valid course ID is required!",
            });
        }

        // Validate course IDs
        const validCourses = await Course.findAll({
            where: { id: parsedCourseIds }
        });

        if (validCourses.length !== parsedCourseIds.length) {
            console.error("Course ID mismatch - Requested:", parsedCourseIds, "Found:", validCourses.map(c => c.id));
            return res.status(404).json({
                success: false,
                message: "One or more selected courses not found!",
            });
        }

        let videoUrl = null;
        let publicId = null;

        if (videoFile) {
            const uploadResult = await uploadMediaToS3(
                videoFile.buffer,
                videoFile.mimetype,
                videoFile.originalname
            );
            videoUrl = uploadResult.url;
            publicId = uploadResult.key;
        }

        const lecture = await Lecture.create({
            lectureTitle,
            isPreviewFree: isPreviewFree || false,
            videoUrl,
            publicId,
            section: section || "General",
            subtitles,
        });

        // Link lecture to courses
        await lecture.addCourses(parsedCourseIds);

        return res.status(201).json({
            success: true,
            message: "Lecture created and linked to courses!",
            lecture,
        });
    } catch (error) {
        console.error("Error creating lecture:", error);
        return res.status(500).json({
            success: false,
            message: "Error while creating the lecture!",
            error: error.message,
        });
    }
};

// Get all lectures for a specific course
export const getCourseLecture = async (req, res) => {
    try {
        const { courseId } = req.params;

        const course = await Course.findByPk(courseId, {
            include: [
                {
                    model: Lecture,
                    as: "lectures",
                    attributes: ["id", "lectureTitle", "videoUrl", "publicId", "isPreviewFree", "section", "position"],
                    through: { attributes: [] },
                },
            ],
            order: [
                [{ model: Lecture, as: "lectures" }, "section", "ASC"],
                [{ model: Lecture, as: "lectures" }, "position", "ASC"],
            ],
        });

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found!",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Lectures fetched successfully!",
            courseTitle: course.course_title,
            lectures: course.lectures,
        });
    } catch (error) {
        console.error("Error fetching course lectures:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to get the course lectures!",
        });
    }
};

// Get ALL lectures (Admin only)
export const getAllLectures = async (req, res) => {
    try {
        const lectures = await Lecture.findAll({
            // You might want to filter by admin/creator ID here if lectures belong to an admin
            // But currently the Lecture model doesn't seem to have a creator_id directly.
            // It's a many-to-many with Course.
            // For now, we return all lectures since it's an admin route.
            order: [["updatedAt", "DESC"]], // Show newest first
            include: [
                {
                    model: Course,
                    as: "courses",
                    attributes: ["id", "course_title"],
                    through: { attributes: [] },
                },
            ],
        });

        return res.status(200).json({
            success: true,
            message: "All lectures fetched successfully!",
            lectures,
        });
    } catch (error) {
        console.error("Error fetching all lectures:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch lectures!",
        });
    }
};

// Edit a lecture
export const editLecture = async (req, res) => {
    try {
        const { lectureTitle, isPreviewFree, section, subtitles } = req.body;
        const { lectureId } = req.params;
        const videoFile = req.file;

        const lecture = await Lecture.findByPk(lectureId);

        if (!lecture) {
            return res.status(404).json({
                success: false,
                message: "Lecture not found!",
            });
        }

        let newVideoUrl = lecture.videoUrl;
        let newPublicId = lecture.publicId;

        // If a new video is uploaded
        if (videoFile) {
            try {
                // Delete old S3 video if it exists
                if (lecture.publicId) {
                    await deleteMediaFromS3(lecture.publicId);
                }

                // Upload new video to S3
                const uploadResult = await uploadMediaToS3(
                    videoFile.buffer,
                    videoFile.mimetype,
                    videoFile.originalname
                );

                newVideoUrl = uploadResult.url;
                newPublicId = uploadResult.key;
            } catch (uploadError) {
                console.error("Error replacing lecture video:", uploadError);
                return res.status(500).json({
                    success: false,
                    message: "Failed to upload video to S3",
                    error: uploadError.message,
                });
            }
        }

        // Update fields
        Object.assign(lecture, {
            lectureTitle: lectureTitle || lecture.lectureTitle,
            videoUrl: newVideoUrl,
            publicId: newPublicId,
            publicId: newPublicId,
            isPreviewFree: isPreviewFree !== undefined ? isPreviewFree : lecture.isPreviewFree,
            section: section || lecture.section,
            subtitles: subtitles || lecture.subtitles,
        });

        const { courseIds } = req.body;
        if (courseIds) {
            const parsedCourseIds = Array.isArray(courseIds)
                ? courseIds
                : JSON.parse(courseIds);
            await lecture.setCourses(parsedCourseIds);
        }

        await lecture.save();

        return res.status(200).json({
            success: true,
            message: "Lecture updated successfully!",
            lecture,
        });

    } catch (error) {
        console.error("Error editing lecture:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to edit the lecture!",
            error: error.message,
        });
    }
};

// Get lecture by ID with all its courses
export const getLectureById = async (req, res) => {
    try {
        const { lectureId } = req.params;

        const lecture = await Lecture.findByPk(lectureId, {
            include: [
                {
                    model: Course,
                    as: "courses",
                    attributes: ["id", "course_title", "category", "course_level"],
                    through: { attributes: [] },
                },
            ],
        });

        if (!lecture) {
            return res.status(404).json({
                success: false,
                message: "Lecture not found!",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Lecture fetched successfully!",
            lecture,
        });

    } catch (error) {
        console.error("Error fetching lecture by ID:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch lecture by ID!",
        });
    }
};

// Delete a lecture
export const removeLecture = async (req, res) => {
    try {
        const { lectureId } = req.params;

        const lecture = await Lecture.findByPk(lectureId);

        if (!lecture) {
            return res.status(404).json({
                success: false,
                message: "Lecture not found!",
            });
        }

        // Delete video from S3
        if (lecture.publicId) {
            try {
                await deleteMediaFromS3(lecture.publicId);
            } catch (err) {
                console.warn("S3 deletion warning:", err.message);
            }
        }

        // Delete lecture (cascade will remove CourseLecture entries)
        await lecture.destroy();

        return res.status(200).json({
            success: true,
            message: "Lecture deleted successfully!",
            deletedLectureId: lectureId,
        });
    } catch (error) {
        console.error("Error removing lecture:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to remove lecture!",
        });
    }
};

// Reorder lectures (for drag and drop)
export const reorderLectures = async (req, res) => {
    try {
        const { lectureOrders } = req.body;
        // lectureOrders is an array of { lectureId, position }

        if (!lectureOrders || !Array.isArray(lectureOrders)) {
            return res.status(400).json({
                success: false,
                message: "Invalid lecture order data!",
            });
        }

        // Update each lecture's position
        const updatePromises = lectureOrders.map(({ lectureId, position }) =>
            Lecture.update(
                { position },
                { where: { id: parseInt(lectureId, 10) } }
            )
        );

        await Promise.all(updatePromises);

        return res.status(200).json({
            success: true,
            message: "Lectures reordered successfully!",
        });
    } catch (error) {
        console.error("Error reordering lectures:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to reorder lectures!",
        });
    }
};

// Rename a section (folder) for all lectures in it
export const renameSection = async (req, res) => {
    try {
        const { courseId } = req.params;
        const { oldSection, newSection } = req.body;

        if (!oldSection || !newSection) {
            return res.status(400).json({
                success: false,
                message: "Both old and new section names are required!",
            });
        }

        // Get the course and its lectures
        const course = await Course.findByPk(courseId, {
            include: [{ model: Lecture, as: "lectures" }]
        });

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found!",
            });
        }

        // Filter lectures that belong to the old section
        const lecturesInSection = course.lectures.filter(l => l.section === oldSection);

        if (lecturesInSection.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No lectures found in this section!",
            });
        }

        // Update section name for all matching lectures
        const lectureIds = lecturesInSection.map(l => l.id);
        await Lecture.update(
            { section: newSection },
            { where: { id: lectureIds } }
        );

        return res.status(200).json({
            success: true,
            message: `Section renamed from "${oldSection}" to "${newSection}"`,
        });
    } catch (error) {
        console.error("Error renaming section:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to rename section!",
        });
    }
};

// Delete a section (folder) and all its lectures
export const deleteSection = async (req, res) => {
    try {
        const { courseId } = req.params;
        const { sectionName } = req.body;

        if (!sectionName) {
            return res.status(400).json({
                success: false,
                message: "Section name is required!",
            });
        }

        // Get the course and its lectures
        const course = await Course.findByPk(courseId, {
            include: [{ model: Lecture, as: "lectures" }]
        });

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found!",
            });
        }

        // Filter lectures that belong to this section
        const lecturesInSection = course.lectures.filter(l => l.section === sectionName);

        if (lecturesInSection.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No lectures found in this section!",
            });
        }

        // Delete videos from S3 and lectures from DB
        for (const lecture of lecturesInSection) {
            if (lecture.publicId) {
                try {
                    await deleteMediaFromS3(lecture.publicId);
                } catch (err) {
                    console.warn("S3 deletion warning:", err.message);
                }
            }
            await lecture.destroy();
        }

        return res.status(200).json({
            success: true,
            message: `Section "${sectionName}" and ${lecturesInSection.length} lecture(s) deleted successfully!`,
            deletedCount: lecturesInSection.length,
        });
    } catch (error) {
        console.error("Error deleting section:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to delete section!",
        });
    }
};