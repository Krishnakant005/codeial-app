const Post = require("../models/post");
const User = require("../models/user.js");
module.exports.home = async function (req, res) {
  try {
  const posts = await Post.find({})
    .sort({ createdAt: -1 })
    .populate("user")
    .populate("likes")
    .populate({
      path: "comments",
      populate: [{ path: "user" }, { path: "likes" }],
    });
    const users = await User.find({});
    return res.render("home", {
      title: "Home",
      posts: posts,
      all_users: users,
    });
  } catch (err) {
    console.log("Error in finding post", err);
    return res.redirect("/");
  }
};
