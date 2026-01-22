import { CommentModel } from "../../DB/model/Comment.model.js";
import { UserModel } from "../../DB/model/User.model.js";
import { PostModel } from "../../DB/model/Post.model.js";
import { Op } from "sequelize";



const createBulkComments = async (req, res) => {
  try {
    const comments = req.body; 
    const result = await CommentModel.bulkCreate(comments);
    return res.status(201).json({ message: "Comments added", result });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

const updateComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const { UserId, content } = req.body;

    const comment = await CommentModel.findByPk(commentId);
    if (!comment) return res.status(404).json({ message: "Comment not found" });

    if (comment.UserId !== UserId)
      return res.status(403).json({ message: "Not authorized" });

    comment.content = content;
    await comment.save();
    return res.json({ message: "Comment updated", comment });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

const findOrCreateComment = async (req, res) => {
  try {
    const { postid, UserId, content } = req.body;

    const [comment, created] = await CommentModel.findOrCreate({
      where: { postid, UserId, content },
    });

    return res.json({ comment, created });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

const searchComments = async (req, res) => {
  try {
    const { word } = req.query;

    const { count, rows } = await CommentModel.findAndCountAll({
      where: {
        content: {
          [Op.like]: `%${word}%`,
        },
      },
    });

    return res.json({ count, results: rows });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

const getNewestComments = async (req, res) => {
  try {
    const { postId } = req.params;

    const comments = await CommentModel.findAll({
      where: { PostId: postId }, // تم التعديل هنا
      order: [["createdAt", "DESC"]],
      limit: 3,
    });

    return res.json(comments);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

const getCommentDetails = async (req, res) => {
  try {
    const { id } = req.params;

    const comment = await CommentModel.findByPk(id, {
      include: [
        { model: UserModel },
        { model: PostModel },
      ],
    });

    if (!comment) return res.status(404).json({ message: "Comment not found" });

    return res.json(comment);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

export default {
  createBulkComments,
  updateComment,
  findOrCreateComment,
  searchComments,
  getNewestComments,
  getCommentDetails,
} 