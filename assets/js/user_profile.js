let avatarInput = document.getElementById("avatar");
let avatarPreview = document.getElementById("avatar-preview");

if (avatarInput && avatarPreview) {
  avatarInput.addEventListener("change", function () {
    let file = this.files[0];

    if (file) {
      let reader = new FileReader();

      reader.onload = function (e) {
        avatarPreview.src = e.target.result;
      };

      reader.readAsDataURL(file);
    }
  });
}
