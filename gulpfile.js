const gulp = require("gulp");

const sass = require("gulp-sass")(require("sass"));
const cssnano = require("gulp-cssnano");
const rev = require("gulp-rev").default;
const uglify = require("gulp-uglify-es").default;
const imagemin = require("gulp-imagemin");
const del = require("del");

// =========================
// DEVELOPMENT
// =========================

gulp.task("css", function () {
  return gulp
    .src("./assets/scss/**/*.scss", {
      base: "./assets/scss",
    })
    .pipe(sass().on("error", sass.logError))
    .pipe(gulp.dest("./public/assets/css"));
});

gulp.task("js", function () {
  return gulp
    .src("./assets/js/**/*.js", {
      base: "./assets/js",
    })
    .pipe(gulp.dest("./public/assets/js"));
});

gulp.task("images", function () {
  return gulp
    .src("./assets/images/**/*.+(png|jpg|gif|svg|jpeg)", {
      base: "./assets/images",
    })
    .pipe(gulp.dest("./public/assets/images"));
});

// =========================
// PRODUCTION - CSS
// =========================

gulp.task("prod:css", function () {
  return gulp
    .src("./assets/scss/**/*.scss", {
      base: "./assets/scss",
    })
    .pipe(sass().on("error", sass.logError))
    .pipe(cssnano())
    .pipe(rev())
    .pipe(gulp.dest("./public/assets/css"))
    .pipe(
      rev.manifest("./public/assets/rev-manifest.json", {
        merge: true,
      }),
    )
    .pipe(gulp.dest("./"));
});

// =========================
// PRODUCTION - JS
// =========================

gulp.task("prod:js", function () {
  return gulp
    .src("./assets/js/**/*.js", {
      base: "./assets/js",
    })
    .pipe(uglify())
    .pipe(rev())
    .pipe(gulp.dest("./public/assets/js"))
    .pipe(
      rev.manifest("./public/assets/rev-manifest.json", {
        merge: true,
      }),
    )
    .pipe(gulp.dest("./"));
});

// =========================
// PRODUCTION - IMAGES
// =========================

gulp.task("prod:images", function () {
  return gulp
    .src("./assets/images/**/*.+(png|jpg|gif|svg|jpeg)", {
      base: "./assets/images",
    })
    .pipe(imagemin())
    .pipe(rev())
    .pipe(gulp.dest("./public/assets/images"))
    .pipe(
      rev.manifest("./public/assets/rev-manifest.json", {
        merge: true,
      }),
    )
    .pipe(gulp.dest("./"));
});

// =========================
// CLEAN
// =========================

gulp.task("clean:assets", function () {
  return del(["./public/assets", "./rev-manifest.json"]);
});

// =========================
// DEVELOPMENT
// =========================

gulp.task(
  "dev",
  gulp.series("clean:assets", gulp.parallel("css", "js", "images")),
);

// =========================
// PRODUCTION
// =========================

gulp.task(
  "build",
  gulp.series(
    "clean:assets",
    gulp.series("prod:css", "prod:js", "prod:images"),
  ),
);
