function checkId(req, res, next) {
  const { id } = req.params;
  if (isNaN(id)) throw new Error("error: inValid ID");
  if (id < 0) throw new Error("error: inValid ID");
  next();
}
function checkBody(req, res, next) {
  const { label, category, priority } = req.body;
  if (!isNaN(label)) throw new Error("error: inValid body");
  if (!isNaN(category)) throw new Error("error: inValid body");
  if (isNaN(priority)) throw new Error("error: inValid body");
  next();
}


module.exports = { checkId, checkBody };
