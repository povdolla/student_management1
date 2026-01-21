const Student = require("../models/student");

exports.createStudent = (req, res) => {
  Student.create(req.body, err => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Student created" });
  });
};

exports.getStudents = (req, res) => {
  Student.findAll((err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

exports.updateStudent = (req, res) => {
  Student.update(req.params.id, req.body, err => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Student updated" });
  });
};

exports.deleteStudent = (req, res) => {
  Student.delete(req.params.id, err => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Student deleted" });
  });
};
