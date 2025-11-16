import { Sequelize } from "sequelize";
import employeeModel from "./employee.js";
import taskModel from "./task.js";

export const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: "./database.sqlite"
});

export const Employee = employeeModel(sequelize);
export const Task = taskModel(sequelize);

Employee.hasMany(Task, { foreignKey: "employeeId" });
Task.belongsTo(Employee, { foreignKey: "employeeId" });