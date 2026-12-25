import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "n8n-workflow-proxy",
    compatibilityDate: "2025-06-17",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "src/index.ts",
    observability: { enabled: true },
    // A secret: a deploy would delete a plain-text dashboard variable.
    env: { N8N_BASE_URL: bindings.secret() },
  },
});
