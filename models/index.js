const sequelize = require("../config/database");

const Student = require("./Student");
const Teacher = require("./Teacher");
const Subject = require("./Subject");
const Enrollment = require("./Enrollment");

Teacher.hasMany(Subject, {
  foreignKey: "teacherId",
});

Subject.belongsTo(Teacher, {
  foreignKey: "teacherId",
});

Student.belongsToMany(Subject, {
  through: Enrollment,
  foreignKey: "studentId",
});

Subject.belongsToMany(Student, {
  through: Enrollment,
  foreignKey: "subjectId",
});

Enrollment.belongsTo(Student, {
  foreignKey: "studentId",
});

Enrollment.belongsTo(Subject, {
  foreignKey: "subjectId",
});

module.exports = {
  sequelize,
  Student,
  Teacher,
  Subject,
  Enrollment,
};