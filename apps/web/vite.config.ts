import { defineConfig, lazyPlugins } from "vite-plus";
import { devtools } from "@tanstack/devtools-vite";
import devtoolsJson from "vite-plugin-devtools-json";

import { tanstackStart } from "@tanstack/react-start/plugin/vite";

import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const config = defineConfig({
    resolve: { tsconfigPaths: true },
    plugins: lazyPlugins(() => [
        devtools(),
        devtoolsJson(),
        tailwindcss(),
        tanstackStart(),
        viteReact(),
    ]),
});

export default config;
