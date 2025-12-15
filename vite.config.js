import { defineConfig } from "vite";
import fg from "fast-glob";
import path from "path";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(async () => {
  // Find all HTML files in src/
  const htmlFiles = await fg(["src/**/*.html"]);
  // Convert to Rollup input object
  const input = htmlFiles.reduce((obj, file) => {
    const name = path
      .relative("src", file)
      .replace(/\\/g, "/")
      .replace(/\.html$/, "");
    obj[name] = path.resolve(__dirname, file);
    return obj;
  }, {});

  return {
    plugins: [tailwindcss()],
    root: "src", // Vite serves from src/
    base: "./",
    build: {
      outDir: "../build", // Build to project-root/dist
      emptyOutDir: true,
      cssCodeSplit: false, // single CSS file

      rollupOptions: {
        input,
        output: {
          entryFileNames: "assets/[name].js",
          chunkFileNames: "assets/[name].js",
          format: "module",
          assetFileNames: (assetInfo) => {
            // if (assetInfo.name && assetInfo.name.endsWith(".css")) {
            //   return "assets/style.css"; // single CSS
            // }
            return "assets/[name][extname]";
          },
        },
      },
    },
    server: {
      open: true,
    },
  };
});
