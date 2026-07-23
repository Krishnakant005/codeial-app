const Post = require('../models/post.js');
const Comment = require('../models/comment.js');
module.exports.create = async function(req,res){
   try{
    const post = await Post.create({
        content : req.body.content,
        user : req.user._id
    });
    return res.redirect('/');
}catch(err){
    console.log('Error in creating post', err);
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
      await Comment.deleteMany({ post: req.params.id });

      return res.redirect("/");
    }

    return res.redirect("/");
  } catch (err) {
    console.log("Error in deleting post:", err);
    return res.redirect("/");
  }
};