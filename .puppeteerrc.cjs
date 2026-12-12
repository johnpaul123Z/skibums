const { join } = require("path");

/** @type {import("puppeteer").Configuration} */
module.exports = {
  // Keep Chrome inside the project so the build artifact and the runtime
  // look at the same path. Render does not persist ~/.cache across those.
  cacheDirectory: join(__dirname, ".cache", "puppeteer"),
};
