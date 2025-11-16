import express from "express";
import { Task, Employee } from "../models/index.js";
const router = express.Router();

router.get("/", async (_, res) => {
  res.json(await Task.findAll({ include: Employee }));
});
router.post("/", async (req, res) => { res.status(201).json(await Task.create(req.body)); });

export default router;