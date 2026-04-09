import vue from "@vitejs/plugin-vue";
import { resolve } from "path";
import { optimize } from "svgo";
import type { Plugin } from "vite";
import { defineConfig } from "vite";
import svgLoader from "vite-svg-loader";

/** Shared SVGO config used by both vite-svg-loader (component imports) and our
 *  custom asset plugin (URL imports). */
const svgoConfig = {
  multipass: true,
  plugins: [
    {
      name: "preset-default",
    },
    "removeDimensions",
    "sortAttrs",
    "removeUselessStrokeAndFill",
    {
      name: "cleanupNumericValues",
      params: {
        floatPrecision: 0,
        leadingZero: false,
        defaultPx: false,
        convertToPx: false,
      },
    },
  ],
} as const;

/**
 * Custom Vite plugin that runs SVGO on SVG files emitted as static assets.
 * vite-svg-loader only handles component imports; URL-imported SVGs (via ?url
 * or import.meta.glob with query: 'url') are emitted as raw assets and need
 * separate optimisation.
 */
function svgAssetOptimizer(): Plugin {
  return {
    name: "svg-asset-optimizer",
    apply: "build",
    generateBundle(_, bundle) {
      for (const [fileName, asset] of Object.entries(bundle)) {
        if (asset.type === "asset" && fileName.endsWith(".svg")) {
          const source =
            typeof asset.source === "string"
              ? asset.source
              : new TextDecoder().decode(asset.source);
          const result = optimize(source, svgoConfig);
          asset.source = result.data;
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [svgAssetOptimizer(), vue(), svgLoader({ svgoConfig })],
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
