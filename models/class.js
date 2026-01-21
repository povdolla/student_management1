const db = require("../config/db");

exports.create = (data, cb) => {
  db.query("INSERT INTO classes SET ?", data, cb);
};

exports.findAll = (cb) => {
  db.query("SELECT * FROM classes", cb);
};

exports.update = (id, data, cb) => {
  db.query("UPDATE classes SET ? WHERE id=?", [data, id], cb);
};

exports.delete = (id, cb) => {
  db.query("DELETE FROM classes WHERE id=?", [id], cb);
};
