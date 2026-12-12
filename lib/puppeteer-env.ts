import { existsSync } from "node:fs";

// Render still has PUPPETEER_EXECUTABLE_PATH pointed at Chrome 127.
// Puppeteer 24 reads that at import time, skips its own download, and then
// refuses to launch because that binary is not there. Drop the override
// before puppeteer loads so it uses the browser installed at build time.
const configured = process.env.PUPPETEER_EXECUTABLE_PATH;
if (configured && !existsSync(configured)) {
  delete process.env.PUPPETEER_EXECUTABLE_PATH;
}
