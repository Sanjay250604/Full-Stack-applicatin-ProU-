import express from "express";
import cors from "cors";
import { sequelize } from "./models/index.js";
import employeeRoutes from "./routes/employees.js";
import taskRoutes from "./routes/tasks.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.json({ message: "API running" }));
app.use("/api/employees", employeeRoutes);
app.use("/api/tasks", taskRoutes);

const PORT = 4000;
app.listen(PORT, async () => {
  await sequelize.sync({ alter: true });
  console.log("Server running at " + PORT);
});