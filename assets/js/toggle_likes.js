console.log("toggle_likes.js loaded");
class ToggleLike {
  constructor(toggleElement) {
    this.toggler = toggleElement;
    this.toggleLike();
  }

  toggleLike() {
    $(this.toggler).click((e) => {
      e.preventDefault();

      let self = this;

      $.ajax({
        type: "POST",
        url: $(self.toggler).attr("href"),

        success: function (response) {
          let likesCountElement = $(self.toggler)
            .siblings(".likes")
            .find("span")
            .first();

          let likesCount = parseInt(likesCountElement.text());

          if (response.data.deleted) {
            likesCount--;
          } else {
            likesCount++;
          }

          likesCountElement.text(likesCount);
        },

        error: function (err) {
          console.log(err.responseText);
        },
      });
    });
  }
}
window.ToggleLike = ToggleLike;
