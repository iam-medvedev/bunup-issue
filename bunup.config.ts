import { defineWorkspace } from "bunup";

export default defineWorkspace(
  [
    {
      name: "package-1",
      root: "packages/package-1",
      config: [
        {
          name: "bundle",
          entry: "src/index.ts",
          onSuccess: {
            cmd: "bun run --watch ./packages/package-1/dist/index.js",
          },
        },
      ],
    },
    {
      name: "package-2",
      root: "packages/package-2",
      config: [
        {
          name: "bundle",
          onSuccess: {
            cmd: "bun run --watch ./packages/package-2/dist/index.js",
          },
        },
      ],
    },
  ],
  {
    format: "esm",
    target: "bun",
    outDir: "./dist",
    watch: true,
  },
);
