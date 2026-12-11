import { cloudflare } from "@cloudflare/vite-plugin";

import { defineConfig } from "vite";

export default defineConfig({
  plugins: [cloudflare()],
  build: {
    // wrangler deploy --minifyと同じく、デプロイするWorkerのコードを圧縮する
    minify: true,
  },
});
