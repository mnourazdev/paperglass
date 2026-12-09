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
const appScript = '<script type="module" src="js/app.js"></script>';
const nativeScript = '<script type="module" src="js/native-bridge.js"></script>';
let html = await readFile(htmlPath, "utf8");
if (!html.includes(nativeScript)) {
  html = html.replace(appScript, `${nativeScript}\n  ${appScript}`);
  await writeFile(htmlPath, html);
}

function run(command, args, cwd = root) {
  const windows = process.platform === "win32";
  const executable = windows ? "cmd.exe" : command;
  const commandArgs = windows
    ? ["/d", "/c", `call ${command} ${args.join(" ")}`]
    : args;
  const result = spawnSync(executable, commandArgs, { cwd, stdio: "inherit" });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

run("npx", [
  "capacitor-assets",
  "generate",
  "--android",
  "--assetPath",
  "assets",
  "--iconBackgroundColor",
  "#0874ed",
  "--splashBackgroundColor",
  "#f3f1ec",
]);

const manifestPath = join(root, "android", "app", "src", "main", "AndroidManifest.xml");
let manifest = await readFile(manifestPath, "utf8");
if (!manifest.includes('android.permission.CAMERA')) {
  manifest = manifest.replace(
    "</manifest>",
    '    <uses-permission android:name="android.permission.CAMERA" />\n' +
      '    <uses-feature android:name="android.hardware.camera" android:required="false" />\n</manifest>'
  );
  await writeFile(manifestPath, manifest);
}

run("npx", ["cap", "sync", "android"]);
run(
  "java",
  [
    "-classpath",
    join("gradle", "wrapper", "gradle-wrapper.jar"),
    "org.gradle.wrapper.GradleWrapperMain",
    "assembleDebug",
  ],
  join(root, "android")
);

const apk = join(root, "android", "app", "build", "outputs", "apk", "debug", "app-debug.apk");
const outputDir = join(root, "dist");
await mkdir(outputDir, { recursive: true });
await cp(apk, join(outputDir, "Paperglass-debug.apk"));
console.log(`APK created: ${join(outputDir, "Paperglass-debug.apk")}`);
