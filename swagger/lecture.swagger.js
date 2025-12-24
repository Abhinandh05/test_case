/**
 * @swagger
 * tags:
 *   name: Lecture
 *   description: Manage course lectures (create, edit, view, and delete)
 */

/**
 * @swagger
 * /api/v1/video/lecture:
 *   post:
 *     summary: Create a new lecture and link it to one or more courses (Admin only)
 *     tags: [Lecture]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - lectureTitle
 *               - courseIds
 *               - videoFile
 *             properties:
 *               lectureTitle:
 *                 type: string
 *               isPreviewFree:
 *                 type: boolean
 *               section:
 *                 type: string
 *               courseIds:
 *                 type: array
 *                 items:
 *                   type: string
 *               videoFile:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Lecture created successfully
 *   get:
 *     summary: Get all lectures across all courses (Admin only)
 *     tags: [Lecture]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all lectures
 */

/**
 * @swagger
 * /api/v1/video/lecture/reorder:
 *   put:
 *     summary: Reorder lectures (Admin only)
 *     tags: [Lecture]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - lectureOrders
 *             properties:
 *               lectureOrders:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     lectureId:
 *                       type: integer
 *                     position:
 *                       type: integer
 *     responses:
 *       200:
 *         description: Lectures reordered successfully
 */

/**
 * @swagger
 * /api/v1/video/{courseId}/section/rename:
 *   put:
 *     summary: Rename a section/folder (Admin only)
 *     tags: [Lecture]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: courseId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - oldSection
 *               - newSection
 *             properties:
 *               oldSection:
 *                 type: string
 *               newSection:
 *                 type: string
 *     responses:
 *       200:
 *         description: Section renamed successfully
 */

/**
 * @swagger
 * /api/v1/video/{courseId}/section/delete:
 *   post:
 *     summary: Delete a section and all its lectures (Admin only)
 *     tags: [Lecture]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: courseId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - sectionName
 *             properties:
 *               sectionName:
 *                 type: string
 *     responses:
 *       200:
 *         description: Section deleted successfully
 */

/**
 * @swagger
 * /api/v1/video/{courseId}/lecture:
 *   get:
 *     summary: Get all lectures for a specific course
 *     tags: [Lecture]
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
 *         description: Successfully fetched course lectures
 */

/**
 * @swagger
 * /api/v1/video/{courseId}/lecture/{lectureId}:
 *   put:
 *     summary: Edit an existing lecture (Admin only)
 *     tags: [Lecture]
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
 *     requestBody:
 *       required: false
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               lectureTitle:
 *                 type: string
 *               isPreviewFree:
 *                 type: boolean
 *               section:
 *                 type: string
 *               videoFile:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Lecture updated successfully
 */

/**
 * @swagger
 * /api/v1/video/lecture/{lectureId}:
 *   delete:
 *     summary: Delete a lecture (Admin only)
 *     tags: [Lecture]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: lectureId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lecture deleted successfully
 *   get:
 *     summary: Get lecture details by ID (Admin only)
 *     tags: [Lecture]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: lectureId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lecture details retrieved successfully
 */
