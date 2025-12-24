/**
 * @swagger
 * tags:
 *   name: Courses
 *   description: Course management, creation, publishing, and access control
 */

/**
 * @swagger
 * /api/v1/course/search:
 *   get:
 *     summary: Search for courses
 *     tags: [Courses]
 *     parameters:
 *       - in: query
 *         name: q
 *         schema:
 *           type: string
 *         description: Keyword to search
 *       - in: query
 *         name: categories
 *         schema:
 *           type: string
 *         description: Comma-separated categories
 *       - in: query
 *         name: sortByPrice
 *         schema:
 *           type: string
 *           enum: [low, high]
 *         description: Sort order for price
 *     responses:
 *       200:
 *         description: List of matching courses
 */

/**
 * @swagger
 * /api/v1/course/published-course:
 *   get:
 *     summary: Get all published courses
 *     tags: [Courses]
 *     responses:
 *       200:
 *         description: Successfully fetched published courses
 */

/**
 * @swagger
 * /api/v1/course/free-courses:
 *   get:
 *     summary: Get all free courses
 *     tags: [Courses]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of free courses
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /api/v1/course/paid-courses:
 *   get:
 *     summary: Get all paid courses
 *     tags: [Courses]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of paid courses with enrollment status
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /api/v1/course/{courseId}/content:
 *   get:
 *     summary: Get limited or free course content
 *     tags: [Courses]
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
 *         description: Course content fetched successfully
 */

/**
 * @swagger
 * /api/v1/course/{courseId}/full-content:
 *   get:
 *     summary: Get full course content (Requires enrollment for paid courses)
 *     tags: [Courses]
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
 *         description: Full course content fetched
 *       403:
 *         description: Access denied - Enrollment required
 */

/**
 * @swagger
 * /api/v1/course/create:
 *   post:
 *     summary: Create a new course (Admin only)
 *     tags: [Courses]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - course_title
 *               - category
 *             properties:
 *               course_title:
 *                 type: string
 *               category:
 *                 type: string
 *               course_type:
 *                 type: string
 *                 enum: [free, paid]
 *               course_price:
 *                 type: number
 *     responses:
 *       201:
 *         description: Course created successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Admin access required
 */

/**
 * @swagger
 * /api/v1/course/creator:
 *   get:
 *     summary: Get courses created by the current user (Admin only)
 *     tags: [Courses]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of creator's courses
 */

/**
 * @swagger
 * /api/v1/course/edit/{courseId}:
 *   put:
 *     summary: Edit an existing course (Admin only)
 *     tags: [Courses]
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
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               course_title:
 *                 type: string
 *               sub_title:
 *                 type: string
 *               description:
 *                 type: string
 *               category:
 *                 type: string
 *               course_level:
 *                 type: string
 *               course_price:
 *                 type: number
 *               course_type:
 *                 type: string
 *                 enum: [free, paid]
 *               course_thumbnail:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Course updated successfully
 */

/**
 * @swagger
 * /api/v1/course/publish/{courseId}:
 *   patch:
 *     summary: Toggle course publish status (Admin only)
 *     tags: [Courses]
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
 *               - publish
 *             properties:
 *               publish:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Course status updated
 */

/**
 * @swagger
 * /api/v1/course/all-courses:
 *   get:
 *     summary: Get all courses including unpublished ones (Admin only)
 *     tags: [Courses]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all courses
 */

/**
 * @swagger
 * /api/v1/course/{courseId}:
 *   get:
 *     summary: Get course details by ID
 *     tags: [Courses]
 *     parameters:
 *       - in: path
 *         name: courseId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Course details retrieved successfully
 */
