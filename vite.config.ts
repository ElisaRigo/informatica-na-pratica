import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "node:fs";
import { componentTagger } from "lovable-tagger";

// The early presentation is inlined so it does not wait for the app bundle.
const homeInstantPreview = () => ({
  name: "home-instant-preview",
  transformIndexHtml(html: string) {
    const directory = path.resolve(__dirname, "src/paginas/home-principal");
    const asset = (name: string) => JSON.parse(fs.readFileSync(path.resolve(__dirname, `src/assets/${name}.asset.json`), "utf8")).url;
    const mobile = asset("home-instant-mobile.webp");
    const desktop = asset("home-instant-desktop.webp");
    const cover = asset("home-copia-5-nunca-mais-medo.png");
    const css = fs.readFileSync(path.join(directory, "initial-home.css"), "utf8");
    const preview = fs.readFileSync(path.join(directory, "initial-home.html"), "utf8")
      .replace("__MOBILE__", mobile).replace("__DESKTOP__", desktop);
    const early = `<style>${css}</style><script>
      if (location.pathname === '/') {
        document.documentElement.setAttribute('data-initial-home', '');
        [[${JSON.stringify(mobile)}, '(max-width:767px)'], [${JSON.stringify(desktop)}, '(min-width:768px)'], [${JSON.stringify(cover)}, '']].forEach(function(item) {
          var link=document.createElement('link'); link.rel='preload'; link.as='image'; link.href=item[0]; link.media=item[1]; link.fetchPriority='high'; document.head.appendChild(link);
        });
      }
    </script>`;
    return html.replace("</head>", `${early}</head>`).replace('<div id="root"></div>', `${preview}<div id="root"></div>`);
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(), homeInstantPreview(), mode === "development" && componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'ui-vendor': ['@radix-ui/react-dialog', '@radix-ui/react-accordion', '@radix-ui/react-select'],
          'form-vendor': ['react-hook-form', '@hookform/resolvers', 'zod'],
          'query-vendor': ['@tanstack/react-query'],
          'icons': ['lucide-react'],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
    minify: 'esbuild',
    cssMinify: 'esbuild',
    target: 'es2015',
    assetsInlineLimit: 4096,
  },
}));
