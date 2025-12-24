/**
 * @swagger
 * tags:
 *   name: Enrollment
 *   description: Manage course enrollment, access control, and student course progress
 */

/**
 * @swagger
 * /api/v1/enrollment/grant:
 *   post:
 *     summary: Grant a student access to a course (Admin only)
 *     tags: [Enrollment]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - courseId
 *             properties:
 *               userId:
 *                 type: integer
 *               courseId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Course access granted successfully
 */

/**
 * @swagger
 * /api/v1/enrollment/bulk-grant:
 *   post:
 *     summary: Grant course access to multiple users (Admin only)
 *     tags: [Enrollment]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - courseId
 *               - userIds
 *             properties:
 *               courseId:
 *                 type: integer
 *               userIds:
 *                 type: array
 *                 items:
 *                   type: integer
 *     responses:
 *       201:
 *         description: Course access granted in bulk
 */

/**
 * @swagger
 * /api/v1/enrollment/revoke/{enrollmentId}:
 *   patch:
 *     summary: Revoke a student's course access (Admin only)
 *     tags: [Enrollment]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: enrollmentId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Course access revoked successfully
 */

/**
 * @swagger
 * /api/v1/enrollment/course/{courseId}:
 *   get:
 *     summary: Get all enrollments for a specific course (Admin only)
 *     tags: [Enrollment]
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
 *         description: Successfully retrieved course enrollments
 */

/**
 * @swagger
 * /api/v1/enrollment/my-courses:
 *   get:
 *     summary: Get all courses the current user is enrolled in
 *     tags: [Enrollment]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successfully fetched enrolled courses
 */

/**
 * @swagger
 * /api/v1/enrollment/check-access/{courseId}:
 *   get:
 *     summary: Check if the current user has access to a course
 *     tags: [Enrollment]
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
 *         description: Access status returned
 */

/**
 * @swagger
 * /api/v1/enrollment/course-content/{courseId}:
 *   get:
 *     summary: Get full content of an enrolled course
 *     tags: [Enrollment]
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
 *         description: Full course content retrieved
 */
