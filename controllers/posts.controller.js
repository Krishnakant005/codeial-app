const Post = require('../models/post.js');
const Comment = require('../models/comment.js');
const Like = require('../models/like.js');
module.exports.create = async function(req,res){
   try{
     let post = await Post.create({
       content: req.body.content,
       user: req.user._id,
     });
     // Populate the user
     post = await post.populate("user");

     if (req.xhr) {
       return res.status(200).json({
         data: {
           post: post,
         },
         message: " Post Created!",
       });
     }
     req.flash("success", "Post Published");
     return res.redirect("/");
   }catch(err){
    req.flash("error", "Error in creating post");
        return res.redirect('/');
}
};

module.exports.destroy = async function (req, res) {

  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.redirect("/");
    }

    if (post.user.equals(req.user.id)) {
      await post.deleteOne();
      await Like.deleteMany({ likeable: post, onModel: 'Post' });
      await Like.deleteMany({ _id: { $in: post.comments } }); 
      await Comment.deleteMany({ post: req.params.id });
      if(req.xhr){
        return res.status(200).json({
        data : {
          post_id : req.params.id
        },
        message : "Post deleted"
        })
      }
      req.flash('success', 'Post and associated comments are deleted');
      return res.redirect("/");
    }

    return res.redirect("/");
  } catch (err) {
    req.flash("error", "Error in creating post");
    return res.redirect("/");
  }
};