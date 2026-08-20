const fs = require("fs");
const path = require("path");
const envi = require("./environment");

module.exports = (app) => {
  app.locals.assetPath = function (filePath) {
    // Development: use original asset
    if (envi.name === "development") {
      return "/" + filePath;
    }
   //return '/' + JSON.parse(fs.readFileSync(path.join(__dirname, '../public/assets/rev-manifest.json'), 'utf8'))[filePath.split('/').pop()];
    // Production: read revision manifest
    const manifestPath = path.join(
      __dirname,
      "../public/assets/rev-manifest.json",
    );

    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));

    // gulp-rev manifest uses filename as the key
    const flatKey = filePath.split("/").pop();
     const revisionedName = manifest[flatKey];

    // Fallback if asset isn't in manifest
    if (!revisionedName) {
      console.warn(`assetPath: no manifest entry for "${flatKey}"`);

      return "/" + filePath;
    }

    // Determine public folder
    const ext = path.extname(flatKey).slice(1);

    const folder = ext === "css" ? "css" : ext === "js" ? "js" : "images";

    return `/${folder}/${revisionedName}`;
  };
};
