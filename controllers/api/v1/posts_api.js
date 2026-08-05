const Post = require('../../../models/post.js');
const Comment =require('../../../models/comment.js');

module.exports.index = async function (req, res) {
    try {
        let posts = await Post.find({})
            .sort({ createdAt: -1 })
            .populate('user')
            .populate({
                path: 'comments',
                populate: {
                    path: 'user'
                }
            });

        return res.status(200).json({
            message: "Lists of posts",
            posts: posts
        });

    } catch (err) {
        console.log(err);

        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};

module.exports.destroy = async function (req, res) {
    try {
        let post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        if (post.user.toString() === req.user.id) {

            await post.deleteOne();
            await Comment.deleteMany({ post: req.params.id });

            return res.status(200).json({
                message: "Post and associated comments are deleted"
            });

        } else {
            return res.status(401).json({
                message: "You don't have authority to delete this post"
            });
        }

    } catch (err) {
        console.log(err);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};