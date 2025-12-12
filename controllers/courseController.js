import { findEnrollment, createEnrollment, addLessonToProgress } from '../models/enrollmentModel.js';

// 1. Enroll User
export const enrollUser = (req, res) => {
    const { userId } = req.body;
    const { courseId } = req.params;

    if (!userId) {
        return res.status(400).json({ error: "userId is required" });
    }

    // Check if already enrolled
    const existing = findEnrollment(userId, courseId);
    if (existing) {
        return res.status(409).json({ message: "User already enrolled" });
    }

    createEnrollment(userId, courseId);
    return res.status(201).json({ message: "Enrollment successful" });
};

// 2. Complete Lesson
export const completeLesson = (req, res) => {
    const { userId } = req.body;
    const { courseId, lessonId } = req.params;

    const enrollment = findEnrollment(userId, courseId);

    if (!enrollment) {
        return res.status(404).json({ error: "User not enrolled" });
    }

    // If lesson is already done, just return OK
    if (enrollment.completedLessons.includes(lessonId)) {
        return res.status(200).json({ message: "Lesson already completed" });
    }

    // Mark as complete
    addLessonToProgress(userId, courseId, lessonId);
    return res.status(200).json({ message: "Lesson marked as complete" });
};

// 3. Get Progress
export const getProgress = (req, res) => {
    const { userId, courseId } = req.params;
    const enrollment = findEnrollment(userId, courseId);

    if (!enrollment) {
        return res.status(404).json({ error: "Enrollment not found" });
    }

    res.status(200).json({
        userId,
        courseId,
        completedLessons: enrollment.completedLessons
    });
};