import next from "eslint-config-next/core-web-vitals";
const config = [
  ...next,
  { rules: { "@next/next/no-html-link-for-pages": "off" } },
  {
    ignores: [
      ".next/**",
      "next-env.d.ts",
      ".local/**",
      "test-results/**",
      "playwright-report/**",
    ],
  },
];
export default config;
