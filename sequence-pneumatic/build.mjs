// 정적 배포 번들 생성: src/index.html -> ./index.html + ./assets/*
// 모든 자산 참조는 상대 경로(./assets/...)라 GitHub Pages 하위 경로에서도 동작한다.
// GLB 모델은 src/ui/bench/glbData.ts에 base64로 내장돼 번들에 포함되므로
// 별도 자산 파일 경로에 의존하지 않는다.
import { rm } from "node:fs/promises";
import tailwindPlugin from "bun-plugin-tailwind";

await rm("./assets", { force: true, recursive: true });

const result = await Bun.build({
  entrypoints: ["./src/index.html"],
  outdir: ".",
  minify: true,
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  naming: {
    asset: "assets/[name]-[hash].[ext]",
    chunk: "assets/[name]-[hash].[ext]",
    entry: "[name].[ext]",
  },
  plugins: [tailwindPlugin],
});

if (!result.success) {
  for (const log of result.logs) console.error(log);
  throw new Error("build failed; see logged diagnostics");
}

for (const output of result.outputs) {
  console.log(output.path, output.size);
}
