const Friendship = require("../models/friendship");
const User = require("../models/user");

module.exports.toggleFriendship = async function (req, res) {
  try {
    let fromUser = await User.findById(req.user._id);
    let toUser = await User.findById(req.params.id);

    // Check if friendship already exists
    let friendship = await Friendship.findOne({
      $or: [
        {
          from_user: req.user._id,
          to_user: req.params.id,
        },
        {
          from_user: req.params.id,
          to_user: req.user._id,
        },
      ],
    });

    if (friendship) {
      // Remove friendship from both users
      fromUser.friendships.pull(friendship._id);
      toUser.friendships.pull(friendship._id);

      await fromUser.save();
      await toUser.save();

      await friendship.deleteOne();
    } else {
      // Create friendship
      friendship = await Friendship.create({
        from_user: req.user._id,
        to_user: req.params.id,
      });

      fromUser.friendships.push(friendship._id);
      toUser.friendships.push(friendship._id);

      await fromUser.save();
      await toUser.save();
    }

    return res.redirect(req.get("Referer") || "/");
  } catch (err) {
    console.log("Error:", err);
    return res.redirect(req.get("Referer") || "/");
  }
};
