import { Model, DataTypes } from "sequelize";
import sequelize from "../config/database";

export class Post extends Model {}

Post.init(
 {
  id: {
   type: DataTypes.INTEGER,
   autoIncrement: true,
   primaryKey: true
  },
  title: DataTypes.STRING,
  content: DataTypes.TEXT,
  userId: DataTypes.INTEGER
 },
 {
  sequelize,
  modelName: "Post"
 }
);