import path from "node:path";
import { fileURLToPath } from "node:url";
import createNextIntlPlugin from "next-intl/plugin";
import { baseConfig } from "./src/config/next";

const root = path.dirname(fileURLToPath(import.meta.url));
export default createNextIntlPlugin("./i18n/request.ts")({
  ...baseConfig,
  turbopack: { root },
  outputFileTracingRoot: root,
});
