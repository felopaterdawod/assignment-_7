import { Model, DataTypes } from "sequelize";
import { sequelize } from "../connection.db.js";
import { UserModel } from "./User.model.js";
import { CommentModel } from "./Comment.model.js";

export class PostModel extends Model {}

PostModel.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
    },
    content: {
      type: DataTypes.TEXT,
    },
  },
  {
    sequelize,      
    tableName: "post",
    timestamps: true,
    paranoid:true
  }
);


PostModel.belongsTo(UserModel,{
  onDelete:"CASCADE",
  onUpdate:"CASCADE"
})
UserModel.hasMany(PostModel)

// PostModel.hasOne(CommentModel)