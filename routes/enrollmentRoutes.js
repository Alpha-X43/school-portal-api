const express = require("express");
const router = express.Router();

const {
  enrollStudent,
  removeEnrollment,
  getStudentSubjects,
  getSubjectStudents,
} = require("../controllers/enrollmentController");

router.post("/students/:studentId/subjects/:subjectId", enrollStudent);
router.delete("/students/:studentId/subjects/:subjectId", removeEnrollment);
router.get("/students/:studentId/subjects", getStudentSubjects);
router.get("/subjects/:subjectId/students", getSubjectStudents);

module.exports = router;