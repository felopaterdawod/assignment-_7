import { CommentModel } from "../../DB/model/Comment.model.js";
import { PostModel } from "../../DB/model/Post.model.js";
import { UserModel } from "../../DB/model/User.model.js";



export const createPost = async (req, res) => {
  try {
    const { title, content, UserId } = req.body;
    // console.log(req.body);
    const post = new PostModel({ title, content, UserId });
    await post.save();
    return res.status(201).json({ message: "Post created", post });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};



const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { UserId } = req.body;

    const post = await PostModel.findByPk(id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    if (post.UserId !== UserId) return res.status(403).json({ message: "Not authorized" });

    await post.destroy();
    return res.json({ message: "Post deleted" });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

const getPostDetails = async (req, res) => {
  try {
    const posts = await PostModel.findAll({
      attributes: ["id", "title"],
      include: [
        { model: UserModel, attributes: ["id", "name"] },
        { model: CommentModel, attributes: ["id", "content"] },
      ],
    });
    return res.json(posts);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

const getCommentCountPerPost = async (req, res) => {
  try {
    const posts = await PostModel.findAll({
      attributes: ["id", "title"],
      include: [
        {
          model: CommentModel,
          attributes: [],
        },
      ],
      group: ["PostModel.id"],
      raw: true,
    });
    return res.json(posts);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};


export default {
  createPost,
  deletePost,
  getPostDetails,
  getCommentCountPerPost
} 