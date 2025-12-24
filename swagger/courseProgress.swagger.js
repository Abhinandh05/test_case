/**
 * @swagger
 * tags:
 *   name: Course Progress
 *   description: Manage student course and lecture progress tracking
 */

/**
 * @swagger
 * /api/v1/course-progress/{courseId}:
 *   get:
 *     summary: Get course progress for the authenticated user
 *     tags: [Course Progress]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: courseId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Successfully retrieved course progress
 */

/**
 * @swagger
 * /api/v1/course-progress/{courseId}/lecture/{lectureId}:
 *   put:
 *     summary: Update lecture progress
 *     tags: [Course Progress]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: courseId
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: lectureId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lecture progress updated
 */

/**
 * @swagger
 * /api/v1/course-progress/{courseId}/complete:
 *   put:
 *     summary: Mark a course as completed
 *     tags: [Course Progress]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: courseId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Course marked as completed
 */

/**
 * @swagger
 * /api/v1/course-progress/{courseId}/incomplete:
 *   put:
 *     summary: Mark a course as incomplete
 *     tags: [Course Progress]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: courseId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Course marked as incomplete
 */
