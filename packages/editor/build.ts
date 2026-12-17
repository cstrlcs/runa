import { watch } from "node:fs";

const isWatch = process.argv.includes("--watch");

async function build() {
  const result = await Bun.build({
    entrypoints: ["src/loader.ts", "src/cms.ts"],
    outdir: "dist",
    format: "esm",
    minify: !isWatch,
    sourcemap: isWatch ? "inline" : "none",
    target: "browser",
    loader: { ".css": "text" },
  });

  if (result.success) {
    console.log(`[cms/editor] built ${result.outputs
      .map((output) => output.path)
      .join(", ")}`);

    return;
  }

  for (const log of result.logs) {
    console.error(log);
  }

  if (!isWatch) {
    throw new Error("Build failed");
  }
}

await build();

if (isWatch) {
  let debounce: ReturnType<typeof setTimeout> | null = null;

  watch(`${import.meta.dir}/src`, { recursive: true }, () => {
    if (debounce) {
      clearTimeout(debounce);
    }

    debounce = setTimeout(build, 80);
  });

  console.log("[cms/editor] watching src/ for changes…");
}
