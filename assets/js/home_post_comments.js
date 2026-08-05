class PostComments {
  // constructor is used to initialize the instance of the class whenever a new instance is created
  constructor(postId) {
    this.postId = postId;
    this.postContainer = $(`#post-${postId}`);
    this.newCommentForm = $(`#post-${postId}-comments-form`);

    this.createComment(postId);

    let self = this;

    // Attach delete functionality to existing comments
    $(".delete-comment-button", this.postContainer).each(function () {
      self.deleteComment($(this));
    });

    // Attach like functionality to existing comments
    $(".toggle-like-button", this.postContainer).each(function () {
      new ToggleLike($(this));
    });
  }

  createComment(postId) {
    let pSelf = this;

    this.newCommentForm.submit(function (e) {
      e.preventDefault();

      let self = this;

      $.ajax({
        type: "POST",
        url: "/comments/create",
        data: $(self).serialize(),

        success: function (data) {
          let newComment = pSelf.newCommentDom(data.data.comment);

          $(`#post-comments-${postId}`).prepend(newComment);

          // Enable delete on new comment
          pSelf.deleteComment($(".delete-comment-button", newComment));

          // Enable like on new comment
          new ToggleLike($(".toggle-like-button", newComment));

          new Noty({
            theme: "relax",
            text: "Comment Published!",
            type: "success",
            layout: "topRight",
            timeout: 1500,
          }).show();
        },

        error: function (error) {
          console.log(error.responseText);
        },
      });
    });
  }

  // Create comment DOM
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
    $(deleteLink).click(function (e) {
      e.preventDefault();

      $.ajax({
        type: "GET",
        url: $(deleteLink).prop("href"),

        success: function (data) {
          $(`#comment-${data.data.comment_id}`).remove();

          new Noty({
            theme: "relax",
            text: "Comment Deleted",
            type: "success",
            layout: "topRight",
            timeout: 1500,
          }).show();
        },

        error: function (error) {
          console.log(error.responseText);
        },
      });
    });
  }
}
