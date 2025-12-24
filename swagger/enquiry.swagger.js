/**
 * @swagger
 * tags:
 *   name: Enquiry
 *   description: Manage contact and course enquiries
 */

/**
 * @swagger
 * /api/v1/enquiry:
 *   post:
 *     summary: Submit a new enquiry
 *     tags: [Enquiry]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - message
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               mobile:
 *                 type: string
 *               course:
 *                 type: string
 *               message:
 *                 type: string
 *     responses:
 *       201:
 *         description: Enquiry submitted successfully
 *   get:
 *     summary: Get all enquiries (Admin only)
 *     tags: [Enquiry]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all enquiries
 */

/**
 * @swagger
 * /api/v1/enquiry/stats:
 *   get:
 *     summary: Get enquiry statistics (Admin only)
 *     tags: [Enquiry]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Enquiry statistics retrieved
 */

/**
 * @swagger
 * /api/v1/enquiry/trend:
 *   get:
 *     summary: Get enquiry trends over time (Admin only)
 *     tags: [Enquiry]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Enquiry trend data retrieved
 */

/**
 * @swagger
 * /api/v1/enquiry/{id}:
 *   get:
 *     summary: Get enquiry details by ID (Admin only)
 *     tags: [Enquiry]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Enquiry details retrieved
 *   put:
 *     summary: Update enquiry status or details (Admin only)
 *     tags: [Enquiry]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [pending, contacted, resolved, closed]
 *     responses:
 *       200:
 *         description: Enquiry updated successfully
 *   delete:
 *     summary: Delete an enquiry (Admin only)
 *     tags: [Enquiry]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Enquiry deleted successfully
 */
