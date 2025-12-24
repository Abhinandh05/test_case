/**
 * @swagger
 * tags:
 *   name: Stats
 *   description: System statistics and dashboard data
 */

/**
 * @swagger
 * /api/v1/stats/dashboard:
 *   get:
 *     summary: Get dashboard statistics (Admin only)
 *     tags: [Stats]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard stats retrieved successfully
 */
