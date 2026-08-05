const Like = require("../models/like");
const Post = require("../models/post");
const Comment = require("../models/comment");

module.exports.create = async function (req, res) {
  try {
    let likeable;
    let deleted = false;

    if (req.query.type === "Post") {
      likeable = await Post.findById(req.query.id);
    } else {
      likeable = await Comment.findById(req.query.id);
    }

    if (!likeable) {
      return res.status(404).json({
        message: "Likeable not found",
      });
    }

    const existingLike = await Like.findOne({
      likeable: req.query.id,
      onModel: req.query.type,
      user: req.user._id,
    });

    if (existingLike) {
      likeable.likes.pull(existingLike._id);

      await likeable.save();
      await existingLike.deleteOne();

      deleted = true;
    } else {
      const newLike = await Like.create({
        user: req.user._id,
        likeable: req.query.id,
        onModel: req.query.type,
      });

      likeable.likes.push(newLike._id);

      await likeable.save();

      deleted = false;
    }

    return res.status(200).json({
      message: "Request Successful!",
      data: {
        deleted,
      },
    });
  } catch (err) {
    console.log("Error in toggling like:", err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
