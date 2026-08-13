import puppeteer from "puppeteer";
import path from "path";
import fs from "fs";
import os from "os";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const htmlPath = path.join(root, "cv.html");
const outPath =
  process.argv[2] ||
  path.join(root, "SabaBarbakadze.pdf");
const tmpPath = path.join(os.tmpdir(), `cv-${Date.now()}.pdf`);

const browser = await puppeteer.launch({
  headless: true,
  args: ["--no-sandbox"],
});
const page = await browser.newPage();
await page.goto(`file:///${htmlPath.replace(/\\/g, "/")}`, {
  waitUntil: "networkidle0",
});
await page.pdf({
  path: tmpPath,
  format: "A4",
  printBackground: true,
  pageRanges: "1",
  margin: { top: 0, right: 0, bottom: 0, left: 0 },
});
await browser.close();

try {
  fs.copyFileSync(tmpPath, outPath);
} catch (err) {
  if (err.code !== "EBUSY" && err.code !== "EPERM") throw err;
  const stale = `${outPath}.old`;
  try {
    fs.renameSync(outPath, stale);
  } catch {
    throw err;
  }
  fs.copyFileSync(tmpPath, outPath);
  try {
    fs.unlinkSync(stale);
  } catch {
    // Viewer may still hold the renamed file; it can be deleted later.
  }
} finally {
  fs.unlinkSync(tmpPath);
}

console.log(`PDF saved to ${outPath}`);
