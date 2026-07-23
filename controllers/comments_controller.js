const Comment = require("../models/comment");
const Post = require("../models/post");

module.exports.create = async function (req, res) {
  try {
    const post = await Post.findById(req.body.post);

    if (post) {
      const comment = await Comment.create({
        content: req.body.content,
        post: req.body.post,
        user: req.user._id,
      });

      post.comments.push(comment._id);

      await post.save();
    }

    return res.redirect("/");
  } catch (err) {
    console.log("Error in commenting:", err);
    return res.redirect("/");
  }
};

module.exports.destroy = async function (req,res){
   try{
    const comment = await Comment.findById(req.params.id);
     if(!comment){
         return res.redirect('/');
     }
     const post = await Post.findById(comment.post);
     if(comment.user.equals(req.user.id) || post.user.equals(req.user.id)){
       await Post.findByIdAndUpdate(comment.post, {
         $pull: { comments: comment._id },
       });

      await comment.deleteOne();
     return res.redirect(req.get("Referrer") || "/");
     }
    return res.redirect("/");
   }catch(err){
    console.log('Error in deleting comment', err);
    return res.redirect('/');
   }
}