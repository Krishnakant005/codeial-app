// method to submit the form data for new post using AJAX
{
  let createPost = function () {
    let newPostForm = $("#new-post-form");

    newPostForm.submit(function (e) {
      e.preventDefault();

      $.ajax({
        type: "post",
        url: "/posts/create",
        data: newPostForm.serialize(),

        success: function (data) {
          let newPost = newPostDom(data.data.post);

          $("#posts-list-container > ul").prepend(newPost);

          deletePost($(".delete-post", newPost));

          // attach ajax comment functionality to the new post
          createComment($(".new-comment-form", newPost));
          new ToggleLike($(".toggle-like-button", newPost));
        },

        error: function (error) {
          console.log(error.responseText);
        },
      });
    });
  };

  // method to create post in DOM

  let newPostDom = function (post) {
    return $(`
        <li class="post-card" id="post-${post._id}">

            <div class="post-header">

                <div class="post-author">
                    <strong>${post.user.name}</strong>
                </div>

                <a class="delete-post" href="/posts/destroy/${post._id}">
                    Delete
                </a>

            </div>

            <div class="post-content">
                ${post.content}
            </div>

           <div class="post-actions">

    <a
        href="/likes/toggle?id=${post._id}&type=Post"
        class="toggle-like-button">
        ❤️ Like
    </a>

    <span class="likes">
        Likes :
        <span id="likes-count-${post._id}">
            ${post.likes.length}
        </span>
    </span>

</div>
            <div class="post-comments">

                <form action="/comments/create" method="POST" class="new-comment-form">

                    <input type="hidden" name="post" value="${post._id}">

                    <textarea
                        name="content"
                        rows="2"
                        placeholder="Write a comment..."
                        required
                    ></textarea>

                    <input type="submit" value="Comment">

                </form>

                <div class="post-comments-list">

                    <ul id="post-comments-${post._id}">

                    </ul>

                </div>

            </div>

        </li>
    `);
  };

  // delete post

  let deletePost = function (deleteLink) {
    $(deleteLink).click(function (e) {
      e.preventDefault();

      $.ajax({
        type: "get",

        url: $(deleteLink).prop("href"),

        success: function (data) {
          $(`#post-${data.data.post_id}`).remove();
        },

        error: function (error) {
          console.log(error.responseText);
        },
      });
    });
  };

  // ===========================
  // Create Comment
  // ===========================

  let createComment = function (commentForm) {
    $(commentForm).submit(function (e) {
      e.preventDefault();

      let self = $(this);

      $.ajax({
        type: "post",
        url: "/comments/create",
        data: self.serialize(),

        success: function (data) {
          let newComment = newCommentDom(data.data.comment);

          $(`#post-comments-${data.data.comment.post}`).prepend(newComment);

          deleteComment($(".delete-comment", newComment));
        },

        error: function (err) {
          console.log(err.responseText);
        },
      });
    });
  };

  // ===========================
  // Comment DOM
  // ===========================

  let newCommentDom = function (comment) {
    return $(`
      <li id="comment-${comment._id}">
          <p>

              <small>
                  <a class="delete-comment"
                     href="/comments/destroy/${comment._id}">
                      Delete
                  </a>
              </small>

              ${comment.content}

              <br>

              <small>
                  ${comment.user.name}
              </small>

          </p>
      </li>
    `);
  };

  // ===========================
  // Delete Comment
  // ===========================

  let deleteComment = function (deleteLink) {
    $(deleteLink).click(function (e) {
      e.preventDefault();

      $.ajax({
        type: "get",

        url: $(deleteLink).prop("href"),

        success: function (data) {
          $(`#comment-${data.data.comment_id}`).remove();
        },

        error: function (err) {
          console.log(err.responseText);
        },
      });
    });
  };

  createPost();

  // enable ajax comments for existing posts
  $(".new-comment-form").each(function () {
    createComment($(this));
  });

  // enable ajax delete for existing posts
  $(".delete-post").each(function () {
    deletePost($(this));
  });

  // enable ajax delete for existing comments
  $(".delete-comment").each(function () {
    deleteComment($(this));
  });
  $(".toggle-like-button").each(function () {
    new ToggleLike($(this));
  });
}
