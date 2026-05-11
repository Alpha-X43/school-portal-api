const { Student, Subject, Enrollment } = require("../models");

exports.enrollStudent = async (req, res, next) => {
  try {
    const { studentId, subjectId } = req.params;

    const student = await Student.findByPk(studentId);
    const subject = await Subject.findByPk(subjectId);

    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }

    if (!subject) {
      return res.status(404).json({ success: false, message: "Subject not found" });
    }

    const existingEnrollment = await Enrollment.findOne({
      where: { studentId, subjectId },
    });

    if (existingEnrollment) {
      return res.status(400).json({
        success: false,
        message: "Student is already enrolled in this subject",
      });
    }

    const enrollment = await Enrollment.create({ studentId, subjectId });

    res.status(201).json({ success: true, data: enrollment });
  } catch (err) {
    next(err);
  }
};

exports.removeEnrollment = async (req, res, next) => {
  try {
    const { studentId, subjectId } = req.params;

    const enrollment = await Enrollment.findOne({
      where: { studentId, subjectId },
    });

    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: "Enrollment not found",
      });
    }

    await enrollment.destroy();

    res.status(200).json({
      success: true,
      message: "Enrollment removed successfully",
    });
  } catch (err) {
    next(err);
  }
};

exports.getStudentSubjects = async (req, res, next) => {
  try {
    const student = await Student.findByPk(req.params.studentId, {
      include: Subject,
    });

    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }

    res.status(200).json({ success: true, data: student.Subjects });
  } catch (err) {
    next(err);
  }
};

exports.getSubjectStudents = async (req, res, next) => {
  try {
    const subject = await Subject.findByPk(req.params.subjectId, {
      include: Student,
    });

    if (!subject) {
      return res.status(404).json({ success: false, message: "Subject not found" });
    }

    res.status(200).json({ success: true, data: subject.Students });
  } catch (err) {
    next(err);
  }
};