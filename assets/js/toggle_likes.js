console.log("toggle_like.js loaded");

class ToggleLike {
  constructor(toggleElement) {
    this.toggler = toggleElement;
    this.bindEvent();
  }

  bindEvent() {
    const self = this;

    $(self.toggler)
      .off("click")
      .on("click", function (e) {
        e.preventDefault();

        $.ajax({
          type: "POST",
          url: $(this).attr("href"),

          success: function (response) {
            const likesCountElement = $(self.toggler)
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
