const db = require("../config/db");

exports.create = (data, cb) => {
  db.query("INSERT INTO subjects SET ?", data, cb);
};

exports.findAll = (cb) => {
  db.query("SELECT * FROM subjects", cb);
};

exports.update = (id, data, cb) => {
  db.query("UPDATE subjects SET ? WHERE id=?", [data, id], cb);
};

exports.delete = (id, cb) => {
  db.query("DELETE FROM subjects WHERE id=?", [id], cb);
};
