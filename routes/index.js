const router = require("express").Router();

const student = require("../controllers/student.controller");
const sclass = require("../controllers/class.controller");
const subject = require("../controllers/subject.controller");

// STUDENTS
router.post("/students", student.createStudent);
router.get("/students", student.getStudents);
router.put("/students/:id", student.updateStudent);
router.delete("/students/:id", student.deleteStudent);

// CLASSES
router.post("/classes", sclass.createClass);
router.get("/classes", sclass.getClasses);
router.put("/classes/:id", sclass.updateClass);
router.delete("/classes/:id", sclass.deleteClass);

// SUBJECTS
router.post("/subjects", subject.createSubject);
router.get("/subjects", subject.getSubjects);
router.put("/subjects/:id", subject.updateSubject);
router.delete("/subjects/:id", subject.deleteSubject);

module.exports = router;
