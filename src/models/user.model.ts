import { Model, DataTypes } from "sequelize";
import sequelize from "../config/database";

export class User extends Model {}

User.init(
 {
  id: {
   type: DataTypes.INTEGER,
   autoIncrement: true,
   primaryKey: true
  },
  name: DataTypes.STRING,
  email: DataTypes.STRING
 },
 {
  sequelize,
  modelName: "User"
 }
);