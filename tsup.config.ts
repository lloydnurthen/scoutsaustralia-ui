import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  dts: false, // declarations come from tsc (TypeScript 7 has no compiler API for tsup)
  sourcemap: true,
  clean: true,
  external: ["react", "react-dom", "react/jsx-runtime"],
  // Lets Next.js server components import the package. Ignored elsewhere.
  banner: { js: "\"use client\";" },
  // The official logo ships inside the package as a data URI, unedited.
  loader: { ".png": "dataurl" },
});
