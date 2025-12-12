import express from 'express';
import { enrollUser, completeLesson, getProgress } from '../controllers/courseController.js';

const router = express.Router();

router.post('/courses/:courseId/enroll', enrollUser);
router.post('/courses/:courseId/lessons/:lessonId/complete', completeLesson);
router.get('/users/:userId/courses/:courseId/progress', getProgress);

export default router;