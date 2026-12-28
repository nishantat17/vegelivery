import type { GlobalConfig } from "semantic-release";

const config: GlobalConfig = {
  branches: ["main"],
  tagFormat: "v${version}",
  repositoryUrl: "https://github.com/nishantat17/vegelivery.git",
  plugins: [
    "@semantic-release/commit-analyzer",
    "@semantic-release/release-notes-generator",
    ["@semantic-release/npm", { npmPublish: false }],
    [
      "@semantic-release/exec",
      {
        prepareCmd: "node scripts/bump-release-number.cjs",
      },
    ],
    [
      "@semantic-release/exec",
      {
        prepareCmd: "pnpm install --lockfile-only",
      },
    ],
    [
      "@semantic-release/git",
      {
        assets: ["package.json"],
        message:
          "chore(release): :bookmark: ${nextRelease.version} (releaseNumber bump) [skip ci]",
      },
    ],
  ],
};

export default config;
