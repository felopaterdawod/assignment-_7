import { Model, DataTypes } from "sequelize";
import { sequelize } from "../connection.db.js";
import { UserModel } from "./User.model.js";
import { PostModel } from "./Post.model.js";

export class CommentModel extends Model {}

CommentModel.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    content: {
      type: DataTypes.TEXT,
    },
  },
  {
    sequelize,      
    tableName: "comment",
    timestamps: true,
  }
);



CommentModel.belongsTo(UserModel)
UserModel.hasMany(CommentModel)
CommentModel.belongsTo(PostModel , {
  onDelete:"CASCADE",
  onUpdate:"CASCADE",
  foreignKey:{
    name:"postid"
  }
})
PostModel.hasMany(CommentModel)