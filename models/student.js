const db = require("../config/db");

exports.create = (data, cb) => {
  db.query("INSERT INTO students SET ?", data, cb);
};

exports.findAll = (cb) => {
  db.query("SELECT * FROM students", cb);
};

exports.update = (id, data, cb) => {
  db.query("UPDATE students SET ? WHERE id=?", [data, id], cb);
};

exports.delete = (id, cb) => {
  db.query("DELETE FROM students WHERE id=?", [id], cb);
};
