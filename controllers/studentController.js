const { Student, Subject } = require("../models");

exports.getAllStudents = async (req, res, next) => {
  try {
    const students = await Student.findAll();
    res.status(200).json({ success: true, data: students });
  } catch (err) {
    next(err);
  }
};

exports.getStudentById = async (req, res, next) => {
  try {
    const student = await Student.findByPk(req.params.id, {
      include: Subject,
    });

    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }

    res.status(200).json({ success: true, data: student });
  } catch (err) {
    next(err);
  }
};

exports.createStudent = async (req, res, next) => {
  try {
    const { firstName, lastName, email, yearLevel } = req.body;

    if (!firstName || !lastName || !email || !yearLevel) {
      return res.status(400).json({
        success: false,
        message: "firstName, lastName, email, and yearLevel are required",
      });
    }

    const student = await Student.create({ firstName, lastName, email, yearLevel });

    res.status(201).json({ success: true, data: student });
  } catch (err) {
    next(err);
  }
};

exports.updateStudent = async (req, res, next) => {
  try {
    const student = await Student.findByPk(req.params.id);

    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }

    await student.update(req.body);

    res.status(200).json({ success: true, data: student });
  } catch (err) {
    next(err);
  }
};

exports.deleteStudent = async (req, res, next) => {
  try {
    const student = await Student.findByPk(req.params.id);

    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }

    await student.destroy();

    res.status(200).json({ success: true, message: "Student deleted successfully" });
  } catch (err) {
    next(err);
  }
};