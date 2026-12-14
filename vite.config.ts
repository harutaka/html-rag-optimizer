import { defineConfig } from "vite-plus";

export default defineConfig({
  test: {
    globals: true,
    environment: "node",
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html"],
      exclude: ["dist/**", "coverage/**", "**/*.d.ts", "test/**", "examples/**"],
    },
  },
  pack: {
    entry: ["src/index.ts", "src/cli.ts"],
    format: ["cjs", "esm"],
    fixedExtension: false,
    dts: { sourcemap: true },
    clean: true,
    minify: false,
    target: "node22",
  },
  fmt: {},
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
  },
});
