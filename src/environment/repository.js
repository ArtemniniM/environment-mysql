const pool = require("../db");

async function getAllDataDB() {
  const connection = await pool.getConnection();
  const sql = `select * from languages`;
  const result = await connection.query(sql);
  return result[0];
}
async function getByIdDB(id) {
  const connection = await pool.getConnection();
  const sql = `select * from languages where id = ?`;
  const result = await connection.query(sql, [id]);
  return result[0];
}

async function addNewElementDB(label, category, priority) {
  const connection = await pool.getConnection();
  const sql = `insert into languages (label,category,priority) values (?,?,?)`;
  await connection.query(sql, [label, category, priority]);
  const sql2 = `select * from languages`;
  const result = await connection.query(sql2);
  return result[0];
}

async function updateByIdDB(id, label, category, priority) {
  const connection = await pool.getConnection();
  const sql = `update languages set label = ? ,category = ?, priority = ? where id = ?`;
  await connection.query(sql, [label, category, priority, id]);
  const sql2 = `select * from languages`;
  const result = await connection.query(sql2);
  return result[0];
}

async function deleteByIdDB(id) {
  const connection = await pool.getConnection();
  const sql = "delete from languages where id = ?";
  await connection.query(sql, [id]);
  const sql2 = `select * from languages`;
  const result = await connection.query(sql2);
  return result[0];
}

async function patchElByIdDB(id, data) {
  const connection = await pool.getConnection();
  const sql = "select * from languages where id = ?";
  const result1 = await connection.query(sql, [id]);

  const object = { ...result1[0][0], ...data };
  const sql2 = `update languages set label = ? ,category = ?, priority = ? where id = ?`;
  await connection.query(sql2, [object.label, object.category, object.priority, object.id]);

  const sql3 = `select * from languages`;
  const result2 = await connection.query(sql3);
  return result2[0];
}

module.exports = { getAllDataDB, getByIdDB, addNewElementDB, updateByIdDB, deleteByIdDB, patchElByIdDB };
