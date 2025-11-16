import express from "express";
import { Employee } from "../models/index.js";
const router = express.Router();

router.get("/", async (_, res) => { res.json(await Employee.findAll()); });
router.post("/", async (req, res) => { res.status(201).json(await Employee.create(req.body)); });

export default router;