import cloudflare from "@cloudflare/oxlint-config/vite-plus";
import { defineConfig } from "vite-plus";

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {
    printWidth: 80,
  },
  lint: {
    extends: [cloudflare],
    env: cloudflare.env,
    ignorePatterns: [...cloudflare.ignorePatterns, "*.gen.ts"],
    options: { typeCheck: true },
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: {
      "no-console": ["error", { allow: ["error"] }],
      "typescript/no-non-null-assertion": "off",
      "vite-plus/prefer-vite-plus-imports": "error",
    },
  },
  run: {
    cache: true,
    tasks: {
      dev: {
        cache: false,
        // command:
        //   "FORCE_COLOR=1 pnpm --color=always --parallel --filter @vegelivery/web --filter @vegelivery/api run dev",
        dependsOn: ["@vegelivery/db#build", "@vegelivery/domain#build"],
        command:
          "pnpm --parallel --filter @vegelivery/db --filter @vegelivery/domain --filter @vegelivery/web --filter @vegelivery/api run dev",
      },
    },
  },
});
