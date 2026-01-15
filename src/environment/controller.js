const express = require("express");
const router = express.Router();
const { getAllArr, getById, addNewElement, updateById, deleteById, patchElById } = require("./service");
const { checkId, checkBody } = require("../middleware");

router.get("/", async (req, res) => {
  try {
    const result = await getAllArr();
    res.status(200).send(result);
  } catch (error) {
    res.status(404).send(error.message);
  }
});

router.get("/:id", checkId, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await getById(id);
    res.status(200).send(result);
  } catch (error) {
    res.status(404).send(error.message);
  }
});

router.post("/", checkBody, async (req, res) => {
  try {
    const { label, category, priority } = req.body;
    const result = await addNewElement(label, category, priority);
    res.status(200).send(result);
  } catch (error) {
    res.status(404).send(error.message);
  }
});

router.put("/:id", checkId, checkBody, async (req, res) => {
  try {
    const { id } = req.params;
    const { label, category, priority } = req.body;
    const result = await updateById(id, label, category, priority);
    res.status(200).send(result);
  } catch (error) {
    res.status(404).send(error.message);
  }
});

router.delete("/:id", checkId, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await deleteById(id);
    res.status(200).send(result);
  } catch (error) {
    res.status(404).send(error.message);
  }
});

router.patch("/:id", checkId, async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;
    const result = await patchElById(id, data);
    res.status(200).send(result);
  } catch (error) {
    res.status(404).send(error.message);
  }
});

module.exports = router;
