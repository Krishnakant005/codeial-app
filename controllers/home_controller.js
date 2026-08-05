const Post = require("../models/post");
const User = require("../models/user.js");
const Friendship = require("../models/friendship");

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

    let users = await User.find({});

    // Figure out who the logged-in user is already friends with
    let friend_ids = [];

    if (req.user) {
      let friendships = await Friendship.find({
        $or: [{ from_user: req.user._id }, { to_user: req.user._id }],
      });

      friend_ids = friendships.map((f) => {
        let otherId = f.from_user.equals(req.user._id)
          ? f.to_user
          : f.from_user;
        return otherId.toString();
      });

      // Don't show the logged-in user in their own users list
      users = users.filter((u) => !u._id.equals(req.user._id));
    }

    return res.render("home", {
      title: "Home",
      posts: posts,
      all_users: users,
      friend_ids: friend_ids,
    });
  } catch (err) {
    console.log("Error in finding post", err);
    return res.redirect("/");
  }
};
