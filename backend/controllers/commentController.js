import Comment from "../models/Comment.js";

export const createComment = async (req, res) => {
  try {
    const { text, projectId } = req.body;

    if (!text || !projectId) {
      return res.status(400).json({ message: "Text and projectId are required" });
    }

    const comment = await Comment.create({
      text,
      project: projectId,
      user: req.user.id,
    });

    const populated = await comment.populate("user", "name role");
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ project: req.params.projectId })
      .populate("user", "name role")
      .sort({ createdAt: -1 });

    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllComments = async (req, res) => {
  try {
    const comments = await Comment.find()
      .populate("user", "name role")
      .populate("project", "title")
      .sort({ createdAt: -1 });

    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteComment = async (req, res) => {
  try {
    const user = req.user;

    if (!user) {
      return res.status(401).json({ message: "No user" });
    }

    if (!["admin", "moderator"].includes(user.role)) {
      return res.status(403).json({ message: "Forbidden" });
    }

    await Comment.findByIdAndDelete(req.params.id);

    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};