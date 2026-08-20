class PostComments {
  constructor(postId) {
    this.postId = postId;
    this.postContainer = $(`#post-${postId}`);
    this.newCommentForm = $(`#post-${postId}-comments-form`);

    this.createComment();

    let self = this;

    // Existing comments
    $(".delete-comment-button", this.postContainer).each(function () {
      self.deleteComment($(this));
    });

    $(".toggle-like-button", this.postContainer).each(function () {
      new ToggleLike($(this));
    });
  }

  createComment() {
    let pSelf = this;

    // Prevent attaching multiple submit handlers
    this.newCommentForm.off("submit").on("submit", function (e) {
      e.preventDefault();

      $.ajax({
        type: "POST",
        url: "/comments/create",
        data: $(this).serialize(),

        success: function (data) {
          let newComment = pSelf.newCommentDom(data.data.comment);

          $(`#post-comments-${pSelf.postId}`).prepend(newComment);

          // Enable delete
          pSelf.deleteComment($(".delete-comment-button", newComment));

          // Enable like
          new ToggleLike($(".toggle-like-button", newComment));

          new Noty({
            theme: "relax",
            text: "Comment Published!",
            type: "success",
            layout: "topRight",
            timeout: 1500,
          }).show();

          $(e.target).trigger("reset");
        },

        error: function (err) {
          console.log(err.responseText);
        },
      });
    });
  }

  newCommentDom(comment) {
    return $(`
            <li id="comment-${comment._id}">

                <p>

                    <small>
                        <a class="delete-comment-button"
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

                <div class="comment-actions">

                    <span class="likes">
                        ❤️
                        <span id="likes-count-${comment._id}">
                            0
                        </span>
                    </span>

                    <a
                        class="toggle-like-button"
                        href="/likes/toggle?id=${comment._id}&type=Comment">
                        Like
                    </a>

                </div>

            </li>
        `);
  }

  deleteComment(deleteLink) {
    $(deleteLink)
      .off("click")
      .on("click", function (e) {
        e.preventDefault();

        $.ajax({
          type: "GET",
          url: $(this).prop("href"),

          success: function (data) {
            $(`#comment-${data.data.comment_id}`).remove();

            new Noty({
              theme: "relax",
              text: "Comment Deleted!",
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
  }
}
