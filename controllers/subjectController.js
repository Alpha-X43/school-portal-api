const { Subject, Teacher, Student } = require("../models");

exports.getAllSubjects = async (req, res, next) => {
  try {
    const subjects = await Subject.findAll({
      include: Teacher,
    });

    res.status(200).json({ success: true, data: subjects });
  } catch (err) {
    next(err);
  }
};

exports.getSubjectById = async (req, res, next) => {
  try {
    const subject = await Subject.findByPk(req.params.id, {
      include: [Teacher, Student],
    });

    if (!subject) {
      return res.status(404).json({ success: false, message: "Subject not found" });
    }

    res.status(200).json({ success: true, data: subject });
  } catch (err) {
    next(err);
  }
};

exports.createSubject = async (req, res, next) => {
  try {
    const { subjectCode, subjectName, units, teacherId } = req.body;

    if (!subjectCode || !subjectName || !units || !teacherId) {
      return res.status(400).json({
        success: false,
        message: "subjectCode, subjectName, units, and teacherId are required",
      });
    }

    const teacher = await Teacher.findByPk(teacherId);

    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: "Teacher not found",
      });
    }

    const subject = await Subject.create({
      subjectCode,
      subjectName,
      units,
      teacherId,
    });

    res.status(201).json({ success: true, data: subject });
  } catch (err) {
    next(err);
  }
};

exports.updateSubject = async (req, res, next) => {
  try {
    const subject = await Subject.findByPk(req.params.id);

    if (!subject) {
      return res.status(404).json({ success: false, message: "Subject not found" });
    }

    await subject.update(req.body);

    res.status(200).json({ success: true, data: subject });
  } catch (err) {
    next(err);
  }
};

exports.deleteSubject = async (req, res, next) => {
  try {
    const subject = await Subject.findByPk(req.params.id);

    if (!subject) {
      return res.status(404).json({ success: false, message: "Subject not found" });
    }

    await subject.destroy();

    res.status(200).json({ success: true, message: "Subject deleted successfully" });
  } catch (err) {
    next(err);
  }
};