import { UserModel } from "../../DB/model/User.model.js";

const signup = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const checkEmail = await UserModel.findOne({ where: { email } });
    if (checkEmail) {
      return res.status(400).json({ message: "Email already exists" });
    }
    const newUser = UserModel.build({ name, email, password, role });
    await newUser.save();
    return res
      .status(201)
      .json({ message: "User added successfully", user: newUser });
  } catch (error) {
    return res.status(500).json({ error });
  }
};


const updateOrCreateUser = async (req, res) => {
  const { id } = req.params;
  const data = req.body;
  try {
    const user = await UserModel.upsert({ id, ...data }, { validate: false });
    return res.status(200).json({ message: "User updated or created successfully" , user });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

const getUserByEmail = async (req, res) => {
  try {
    const { email } = req.query;
    const user = await UserModel.findOne({ where: { email } });
    if (!user) return res.status(404).json({ message: "User not found" });
    return res.json(user);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};



const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await UserModel.findByPk(id, {
      attributes: { exclude: ["role"] },
    });
    if (!user) return res.status(404).json({ message: "User not found" });
    return res.json(user);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

export default {
  signup,
  updateOrCreateUser,
  getUserByEmail,
  getUserById
};
