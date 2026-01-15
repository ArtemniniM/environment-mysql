const { getAllDataDB, getByIdDB, addNewElementDB, updateByIdDB, deleteByIdDB, patchElByIdDB } = require("./repository");

async function getAllArr() {
  const result = await getAllDataDB();
  return result;
}

async function getById(id) {
  const result = await getByIdDB(id);
  return result;
}
async function addNewElement(label, category, priority) {
  const result = await addNewElementDB(label, category, priority);
  return result;
}

async function updateById(id, label, category, priority) {
  const result = await updateByIdDB(id, label, category, priority);
  return result;
}

async function deleteById(id) {
  const result = await deleteByIdDB(id);
  return result;
}
async function patchElById(id, data) {
  const result = await patchElByIdDB(id, data);
  return result;
}

module.exports = { getAllArr, getById, addNewElement, updateById, deleteById, patchElById };
