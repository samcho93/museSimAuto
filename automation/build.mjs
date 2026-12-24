// 독립 실행 정적 버전 빌드: src/main.tsx → assets/app.js + assets/app.css, index.html 생성.
// STEP 메시(kn/san.bin) base64는 app.js 번들에 넣지 않고 assets/model-kn.js·model-san.js로
// 분리한다(단일 파일 GitHub 푸시 크기 제한 HTTP 413 대응 — 어떤 파일도 4MB를 넘지 않게).
// index.html이 app.js보다 먼저 두 파일을 로드해 전역 __MODEL_DATA__로 제공하고,
// 로더(src/view/scene.ts loadStepModel)가 그 값을 디코딩한다.
// PBR 텍스처 base64는 src/assets/pbrData.ts에 내장돼 있으나 현재 번들에는 포함되지 않는다.
// 결과물에 바이너리 파일이 없다.
// 사용법: bun install && bun run build   (결과물은 정적 서버/GitHub Pages 하위 경로에서 그대로 열림)
import { rm, writeFile } from "node:fs/promises";
import tailwindPlugin from "bun-plugin-tailwind";
import { MODEL_DATA } from "./src/assets/modelData.ts";

await rm("./assets", { force: true, recursive: true });

const result = await Bun.build({
  entrypoints: ["./src/main.tsx"],
  outdir: "./assets",
  target: "browser",
  minify: true,
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  naming: {
    entry: "app.[ext]",
    chunk: "[name]-[hash].[ext]",
    asset: "[name].[ext]",
  },
  plugins: [tailwindPlugin],
});

if (!result.success) {
  for (const log of result.logs) console.error(log);
  throw new Error("build failed");
}

// STEP 메시 base64를 장비별 텍스트 파일로 분리해 전역으로 제공한다.
// 8192자 청크로 나눠 한 줄이 과도하게 길어지지 않게 하면서 파일 크기 증가는 무시할 수준으로 둔다.
const modelFiles = [];
for (const [model, b64] of Object.entries(MODEL_DATA)) {
  const chunks = [];
  for (let i = 0; i < b64.length; i += 8192) chunks.push(`"${b64.slice(i, i + 8192)}"`);
  const js =
    `// STEP 메시 base64 (${model}) — src/assets/modelData.ts에서 빌드 시 분리 생성.\n` +
    `// index.html이 app.js보다 먼저 로드해 전역 __MODEL_DATA__.${model} 로 제공한다.\n` +
    `(window.__MODEL_DATA__=window.__MODEL_DATA__||{}).${model}=\n` +
    chunks.join("+\n") +
    ";\n";
  const path = `./assets/model-${model}.js`;
  await writeFile(path, js);
  modelFiles.push({ path, size: Buffer.byteLength(js) });
}

const html = `<!doctype html>
<html lang="ko">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no" />
    <meta name="color-scheme" content="light dark" />
    <link rel="icon" href="data:," />
    <title>자동화설비 실기 3D 시뮬레이터</title>
    <link rel="stylesheet" href="./assets/app.css" />
    <script src="./assets/model-kn.js"></script>
    <script src="./assets/model-san.js"></script>
    <script type="module" src="./assets/app.js"></script>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>
`;
await writeFile("./index.html", html);

for (const o of result.outputs) {
  console.log(`${o.path}  ${o.size} B (${(o.size / 1024 / 1024).toFixed(2)} MiB)`);
}
for (const f of modelFiles) {
  console.log(`${f.path}  ${f.size} B (${(f.size / 1024 / 1024).toFixed(2)} MiB)`);
}
console.log("index.html written");
