const { Teacher, Subject } = require("../models");

exports.getAllTeachers = async (req, res, next) => {
  try {
    const teachers = await Teacher.findAll();
    res.status(200).json({ success: true, data: teachers });
  } catch (err) {
    next(err);
  }
};

exports.getTeacherById = async (req, res, next) => {
  try {
    const teacher = await Teacher.findByPk(req.params.id, {
      include: Subject,
    });

    if (!teacher) {
      return res.status(404).json({ success: false, message: "Teacher not found" });
    }

    res.status(200).json({ success: true, data: teacher });
  } catch (err) {
    next(err);
  }
};

exports.createTeacher = async (req, res, next) => {
  try {
    const { firstName, lastName, email, department } = req.body;

    if (!firstName || !lastName || !email || !department) {
      return res.status(400).json({
        success: false,
        message: "firstName, lastName, email, and department are required",
      });
    }

    const teacher = await Teacher.create({ firstName, lastName, email, department });

    res.status(201).json({ success: true, data: teacher });
  } catch (err) {
    next(err);
  }
};

exports.updateTeacher = async (req, res, next) => {
  try {
    const teacher = await Teacher.findByPk(req.params.id);

    if (!teacher) {
      return res.status(404).json({ success: false, message: "Teacher not found" });
    }

    await teacher.update(req.body);

    res.status(200).json({ success: true, data: teacher });
  } catch (err) {
    next(err);
  }
};

exports.deleteTeacher = async (req, res, next) => {
  try {
    const teacher = await Teacher.findByPk(req.params.id);

    if (!teacher) {
      return res.status(404).json({ success: false, message: "Teacher not found" });
    }

    await teacher.destroy();

    res.status(200).json({ success: true, message: "Teacher deleted successfully" });
  } catch (err) {
    next(err);
  }
};