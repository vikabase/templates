#!/usr/bin/env node
// Push this skill's current local content/vika-ads-app/ code to its deployed AirApp: creates it
// if this Space has never had one, or proposes an update if it does. Always a
// pending, always-review-first ChangeRequest — merge it in VikaBase before the
// change takes effect. Use this after editing content/vika-ads-app/ files; scripts/setup.mjs
// only ever creates the AirApp once and does not re-push edits.
//
// Usage: node scripts/publish_airapp.mjs
//
// Connects with the trusted process's own credentials (VIKABASE_BASE_URL,
// VIKABASE_API_KEY, VIKABASE_SPACE_ID), never the AirApp's ambient session.

import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createBusabaseClient } from "vikabase-sdk";
import { publishAirApp } from "vikabase-sdk/airapp";
import { appConfig } from "./lib/config.js";
import { requireRepositorySource } from "./lib/repository-source.mjs";

const appRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "content", "vika-ads-app");
if (process.argv.includes("--help") || process.argv.includes("-h")) {
  console.log("Usage: node scripts/publish_airapp.mjs\nRequires the full template checkout; installed users open the AirApp in VikaBase.");
  process.exit(0);
}
requireRepositorySource(path.join(appRoot, "../.."));

function fail(message) {
  console.error(message);
  process.exit(1);
}

const required = (name) => {
  const value = process.env[name];
  if (!value) fail(`缺少环境变量 ${name}。可信脚本需要自己的 VikaBase 凭据，不会借用 AirApp 会话。`);
  return value;
};

const client = createBusabaseClient({
  baseUrl: required("VIKABASE_BASE_URL"),
  apiKey: required("VIKABASE_API_KEY"),
  ...(process.env.VIKABASE_SPACE_ID ? { spaceId: process.env.VIKABASE_SPACE_ID } : {}),
});

const SKIP_NAMES = new Set(["node_modules", ".git", ".DS_Store", "coverage", "test-results", "playwright-report"]);
async function readAirAppFiles(dir = appRoot, prefix = "") {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (SKIP_NAMES.has(entry.name)) continue;
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await readAirAppFiles(abs, rel)));
    } else {
      files.push({ path: rel, content: await readFile(abs, "utf8") });
    }
  }
  return files;
}

const files = await readAirAppFiles();

let result;
try {
  result = await publishAirApp(client, appConfig, files);
} catch (error) {
  fail(`发布 AirApp 失败：${error instanceof Error ? error.message : error}`);
}

console.log(`AirApp ${result.status === "created" ? "创建" : "更新"}请求已提交：${result.changeRequestId}（待审核）`);
console.log("请在 VikaBase 里审核并合并这个 ChangeRequest 后，改动才会生效。");
