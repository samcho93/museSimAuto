// 독립 실행 정적 버전 빌드: src/main.tsx → assets/app.js + assets/app.css, index.html 생성.
// STEP 메시(kn/san.bin)와 PBR 텍스처는 base64로 소스에 내장돼 있어
// (src/assets/modelData.ts · pbrData.ts) 결과물에 바이너리 파일이 없다.
// 사용법: bun install && bun run build   (결과물은 정적 서버/GitHub Pages 하위 경로에서 그대로 열림)
import { rm, writeFile } from "node:fs/promises";
import tailwindPlugin from "bun-plugin-tailwind";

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

const html = `<!doctype html>
<html lang="ko">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no" />
    <meta name="color-scheme" content="light dark" />
    <link rel="icon" href="data:," />
    <title>자동화설비 실기 3D 시뮬레이터</title>
    <link rel="stylesheet" href="./assets/app.css" />
    <script type="module" src="./assets/app.js"></script>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>
`;
await writeFile("./index.html", html);

for (const o of result.outputs) {
  console.log(`${o.path}  ${(o.size / 1024).toFixed(1)} KiB`);
}
console.log("index.html written");
