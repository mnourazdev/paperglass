import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const webDir = join(root, "www");
const publicFiles = ["index.html", "manifest.webmanifest", "sw.js", "css", "js", "icons"];

await mkdir(webDir, { recursive: true });
for (const entry of publicFiles) {
  await cp(join(root, entry), join(webDir, entry), { recursive: true, force: true });
}

await build({
  entryPoints: [join(root, "scripts", "native-bridge.js")],
  bundle: true,
  format: "esm",
  platform: "browser",
  target: "es2020",
  outfile: join(webDir, "js", "native-bridge.js"),
});

const htmlPath = join(webDir, "index.html");
const nativeScript = '<script type="module" src="js/native-bridge.js"></script>';
let html = await readFile(htmlPath, "utf8");
if (!html.includes(nativeScript)) {
  html = html.replace(
    '<script type="module" src="js/app.js"></script>',
    `${nativeScript}\n  <script type="module" src="js/app.js"></script>`
  );
  await writeFile(htmlPath, html);
}

function run(command, args) {
  const windows = process.platform === "win32";
  const result = spawnSync(
    windows ? "cmd.exe" : command,
    windows ? ["/d", "/c", `call ${command} ${args.join(" ")}`] : args,
    { cwd: root, stdio: "inherit" }
  );
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

run("npx", [
  "capacitor-assets", "generate", "--ios", "--assetPath", "assets",
  "--iconBackgroundColor", "#0874ed", "--splashBackgroundColor", "#f3f1ec",
]);
run("npx", ["cap", "sync", "ios"]);
console.log("iOS web assets, native plugins, and app icons synced. Open ios/App/App.xcodeproj in Xcode to build.");
