const Class = require("../models/class");

exports.createClass = (req, res) => {
  Class.create(req.body, err => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Class created" });
  });
};

exports.getClasses = (req, res) => {
  Class.findAll((err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

exports.updateClass = (req, res) => {
  Class.update(req.params.id, req.body, err => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Class updated" });
  });
};

exports.deleteClass = (req, res) => {
  Class.delete(req.params.id, err => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Class deleted" });
  });
};
