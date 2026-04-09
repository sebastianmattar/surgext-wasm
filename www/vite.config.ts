import vue from "@vitejs/plugin-vue";
import { resolve } from "path";
import { defineConfig } from "vite";
import svgLoader from "vite-svg-loader";

export default defineConfig({
  plugins: [
    vue(),
    svgLoader({
      svgoConfig: {
        multipass: true,
        plugins: [
          {
            name: "preset-default",
            params: { overrides: { removeViewBox: false } },
          },
          "removeDimensions",
          "sortAttrs",
          "removeUselessStrokeAndFill",
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
    },
    preserveSymlinks: false,
  },
  server: {
    fs: {
      allow: [".", "../resources/classic-skin-svgs"],
    },
  },
  build: {
    outDir: "dist",
    assetsInlineLimit: 4096,
  },
});
