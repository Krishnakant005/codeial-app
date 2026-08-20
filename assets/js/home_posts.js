{
  // ===========================
  // Create Post
  // ===========================

  const createPost = () => {
    const newPostForm = $("#new-post-form");

    newPostForm.off("submit").on("submit", function (e) {
      e.preventDefault();

      $.ajax({
        type: "POST",
        url: "/posts/create",
        data: newPostForm.serialize(),

        success: function (data) {
          const post = newPostDom(data.data.post);

          $("#posts-list-container > ul").prepend(post);

          deletePost($(".delete-post", post));

          // Initialize comments for this post
          new PostComments(data.data.post._id);

          // Initialize only the post like button
          new ToggleLike($(".post-actions .toggle-like-button", post));

          newPostForm.trigger("reset");

          new Noty({
            theme: "relax",
            text: "Post Published!",
            type: "success",
            layout: "topRight",
            timeout: 1500,
          }).show();
        },

        error: function (err) {
          console.log(err.responseText);
        },
      });
    });
  };

  // ===========================
  // Post DOM
  // ===========================

  const newPostDom = (post) => {
    return $(`
            <li id="post-${post._id}" class="post">

                <div class="post-header">

                    <div class="post-author">
                        <strong>${post.user.name}</strong>
                    </div>

                    <a class="delete-post"
                       href="/posts/destroy/${post._id}">
                        Delete
                    </a>

                </div>

                <div class="post-content">
                    ${post.content}
                </div>

                <div class="post-actions">

                    <a
                        class="toggle-like-button"
                        href="/likes/toggle?id=${post._id}&type=Post">
                        ❤️ Like
                    </a>

                    <span class="likes">
                        Likes :
                        <span id="likes-count-${post._id}">
                            ${post.likes.length}
                        </span>
                    </span>

                </div>

                <form
                    id="post-${post._id}-comments-form"
                    class="new-comment-form"
                    action="/comments/create"
                    method="POST">

                    <input
                        type="hidden"
                        name="post"
                        value="${post._id}">

                    <textarea
                        name="content"
                        rows="2"
                        placeholder="Write a comment..."
                        required></textarea>

                    <input
                        type="submit"
                        value="Comment">

                </form>

                <ul id="post-comments-${post._id}"></ul>

            </li>
        `);
  };

  // ===========================
  // Delete Post
  // ===========================

  const deletePost = (deleteLink) => {
    $(deleteLink)
      .off("click")
      .on("click", function (e) {
        e.preventDefault();

        $.ajax({
          type: "GET",
          url: $(this).attr("href"),

          success: function (data) {
            $(`#post-${data.data.post_id}`).remove();

            new Noty({
              theme: "relax",
              text: "Post Deleted!",
              type: "success",
              layout: "topRight",
              timeout: 1500,
            }).show();
          },

          error: function (err) {
            console.log(err.responseText);
          },
        });
      });
  };

  // ===========================
  // Initialize Existing Posts
  // ===========================

  createPost();

  $(".post").each(function () {
    deletePost($(".delete-post", this));

    new ToggleLike($(".post-actions .toggle-like-button", this));

    const postId = this.id.replace("post-", "");

    new PostComments(postId);
  });
}
