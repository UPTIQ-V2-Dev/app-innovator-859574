import { statisticsController } from '../../controllers/index.ts';
import validate from '../../middlewares/validate.ts';
import { statisticsValidation } from '../../validations/index.ts';
import express from 'express';

const router = express.Router();

// Public route - no authentication required
router
    .route('/')
    .get(validate(statisticsValidation.getStatistics), statisticsController.getStatistics);

export default router;

/**
 * @swagger
 * tags:
 *   name: Statistics
 *   description: Application statistics for landing page
 */

/**
 * @swagger
 * /api/stats:
 *   get:
 *     summary: Get application statistics
 *     description: Get application statistics for landing page including user count, projects, tasks, and uptime.
 *     tags: [Statistics]
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 users:
 *                   type: integer
 *                   description: Number of users in the system
 *                   example: 10247
 *                 projects:
 *                   type: integer
 *                   description: Number of projects (hardcoded)
 *                   example: 52341
 *                 tasks:
 *                   type: integer
 *                   description: Number of tasks (hardcoded)
 *                   example: 1234567
 *                 uptime:
 *                   type: number
 *                   format: float
 *                   description: Server uptime percentage
 *                   example: 99.94
 *       "500":
 *         $ref: '#/components/responses/InternalServerError'
 */