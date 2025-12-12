const db = {
    // Key will be "userId-courseId"
    enrollments: {}
};

//Find an enrollment
export const findEnrollment = (userId, courseId) => {
    const key = `${userId}-${courseId}`;
    return db.enrollments[key];
};

//Create a new enrollment
export const createEnrollment = (userId, courseId) => {
    const key = `${userId}-${courseId}`;
    db.enrollments[key] = {
        userId,
        courseId,
        completedLessons: []
    };
    return db.enrollments[key];
};

//Add a lesson to completed list
export const addLessonToProgress = (userId, courseId, lessonId) => {
    const key = `${userId}-${courseId}`;
    const record = db.enrollments[key];
    if (record) {
        record.completedLessons.push(lessonId);
    }
};