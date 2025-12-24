/**
 * @swagger
 * tags:
 *   name: UserForm
 *   description: User form submission and management with role-based access control
 */

/**
 * @swagger
 * /api/v1/form/submit:
 *   post:
 *     summary: Submit a new form
 *     tags: [UserForm]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - formData
 *             properties:
 *               formData:
 *                 type: object
 *     responses:
 *       201:
 *         description: Form submitted successfully
 */

/**
 * @swagger
 * /api/v1/form/my:
 *   get:
 *     summary: Get the current user's submitted form
 *     tags: [UserForm]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Form retrieved successfully
 */

/**
 * @swagger
 * /api/v1/form/edit/{formId}:
 *   put:
 *     summary: Edit a form (Admin/Mentor only)
 *     tags: [UserForm]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: formId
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
 *               formData:
 *                 type: object
 *               status:
 *                 type: string
 *                 enum: [draft, submitted, approved, rejected]
 *     responses:
 *       200:
 *         description: Form updated successfully
 */

/**
 * @swagger
 * /api/v1/form/all:
 *   get:
 *     summary: Get all submitted forms (Admin/Mentor only)
 *     tags: [UserForm]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Forms retrieved successfully
 */

/**
 * @swagger
 * /api/v1/form/history/{formId}:
 *   get:
 *     summary: Get edit history for a form (Admin/Mentor only)
 *     tags: [UserForm]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: formId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Form history retrieved successfully
 */