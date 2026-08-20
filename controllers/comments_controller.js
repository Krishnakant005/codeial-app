const Comment = require("../models/comment");
const Post = require("../models/post");
const Like = require('../models/like.js');
//const commentMailer = require("../mailers/comments_mailer.js");
const queue = require('../config/kue.js');
console.log("Comment controller called");
module.exports.create = async function (req, res) {
  try {
    const post = await Post.findById(req.body.post);

    if (!post) {
      return res.redirect("/");
    }

    let comment = await Comment.create({
      content: req.body.content,
      post: req.body.post,
      user: req.user._id,
    });

    post.comments.push(comment._id);
    await post.save();

    //comment = await comment.populate("user");
    comment = await comment.populate({
      path: "user",
      select: "name email",
    });

    // Send email
    //commentMailer.newComment(comment);
    let job = queue.create("emails", comment).save(function (err) {
      if (err) {
        console.log("Error in creating a queue", err);
        return;
      }

      console.log("Job ID:", job.id);
    });
    if (req.xhr) {
      return res.status(200).json({
        data: {
          comment,
        },
        message: "Comment Created!",
      });
    }

    req.flash("success", "Comment Created!");
    return res.redirect(req.get("Referrer") || "/");
  } catch (err) {
    console.log("Error in commenting:", err);
    return res.redirect("/");
  }
};
module.exports.destroy = async function (req, res) {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.redirect("/");
    }

    const post = await Post.findById(comment.post);

    // Only the comment owner or the post owner can delete the comment
    if (comment.user.equals(req.user.id) || post.user.equals(req.user.id)) {
      // Remove comment reference from the post
      await Post.findByIdAndUpdate(comment.post, {
        $pull: { comments: comment._id },
      });
    await Like.deleteMany({ likeable: comment._id, onModel: 'Comment' });
      // Delete the comment
      await comment.deleteOne();

      // AJAX request
      if (req.xhr) {
        return res.status(200).json({
          data: {
            comment_id: req.params.id,
          },
          message: "Comment Deleted!",
        });
      }

      req.flash("success", "Comment Deleted!");
      return res.redirect(req.get("Referrer") || "/");
    }

    return res.redirect("/");
  } catch (err) {
    console.log("Error in deleting comment:", err);
    return res.redirect("/");
  }
};
