import { bindings, defineConfig } from "cf/config";

import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig(({ isPreview }) => ({
  worker: {
    name: "epgs-reserves-ical",
    compatibilityDate: "2026-11-03",
    entrypoint,
    workersDev: true,
    previewUrls: true,
    domains: ["epgs-ical.hiroxto.net"],
    env: {
      // cf devは宣言したシークレットだけを.dev.varsから読み込む
      // cf deployはCloudflareに設定済みの値を引き継ぐため、Cloudflareに未設定のシークレットがあるとデプロイに失敗する
      ACCESS_KEY: bindings.secret(),
      UID_NAMESPACE: bindings.secret(),
      // Previewsでは本番のバケットに書き込まないよう、プレビュー用のバケットを使う
      EPGS_ICAL_BUCKET: bindings.r2({
        name: isPreview ? "epgs-ical-bucket-preview" : "epgs-ical-bucket",
      }),
    },
    observability: {
      enabled: true,
      headSamplingRate: 1,
    },
  },
}));
