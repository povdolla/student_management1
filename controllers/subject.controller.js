const Subject = require("../models/subject");

exports.createSubject = (req, res) => {
  Subject.create(req.body, err => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Subject created" });
  });
};

exports.getSubjects = (req, res) => {
  Subject.findAll((err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

exports.updateSubject = (req, res) => {
  Subject.update(req.params.id, req.body, err => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Subject updated" });
  });
};

exports.deleteSubject = (req, res) => {
  Subject.delete(req.params.id, err => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Subject deleted" });
  });
};
