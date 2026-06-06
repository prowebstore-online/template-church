import { describe, expect, test } from "bun:test";
import { readFileSync, existsSync } from "fs";
import { join } from "path";

const SCAFFOLD = join(import.meta.dir, "..", "scaffold");

describe("church template scaffold", () => {
  const requiredFiles = [
    "package.json",
    "tsconfig.json",
    "wrangler.toml",
    "src/index.ts",
    "schema/migrations/001_initial.sql",
    "schema/seed.sql",
    ".github/workflows/deploy.yml",
    ".github/workflows/ci.yml",
    "README.md",
    "CLAUDE.md",
    ".gitignore",
    "LICENSE",
  ];

  test("all scaffold files exist", () => {
    for (const f of requiredFiles) {
      expect(existsSync(join(SCAFFOLD, f))).toBe(true);
    }
  });

  test("wrangler.toml has __SITE_ID__ placeholder", () => {
    const toml = readFileSync(join(SCAFFOLD, "wrangler.toml"), "utf-8");
    expect(toml).toContain("__SITE_ID__");
    expect(toml).toContain("__D1_DATABASE_ID__");
  });

  test("D1 migration creates all required tables", () => {
    const sql = readFileSync(join(SCAFFOLD, "schema/migrations/001_initial.sql"), "utf-8");
    const tables = ["site_meta", "entity_schemas", "entity_records", "pages", "users", "sessions", "submissions", "admin_views"];
    for (const t of tables) {
      expect(sql).toContain(`CREATE TABLE IF NOT EXISTS ${t}`);
    }
  });

  test("seed SQL has all 19 entity schemas", () => {
    const sql = readFileSync(join(SCAFFOLD, "schema/seed.sql"), "utf-8");
    const entities = ["person", "sermon_series", "sermon", "event", "event_registration", "ministry", "small_group", "belief", "donation_fund", "prayer_request", "volunteer_signup", "connect_card", "service_time", "blog_post", "kids_program", "photo_album", "testimony", "newsletter_signup", "missionary"];
    for (const e of entities) {
      expect(sql).toContain(`'${e}'`);
    }
  });

  test("seed SQL has all 16 pages", () => {
    const sql = readFileSync(join(SCAFFOLD, "schema/seed.sql"), "utf-8");
    const pages = ["/", "/sermons", "/events", "/news", "/ministries", "/groups", "/give", "/prayer", "/volunteer", "/kids", "/gallery", "/stories", "/missions", "/live", "/about", "/visit"];
    for (const p of pages) {
      expect(sql).toContain(`'${p}'`);
    }
  });

  test("seed SQL has sample records", () => {
    const sql = readFileSync(join(SCAFFOLD, "schema/seed.sql"), "utf-8");
    expect(sql).toContain("Pastor James Kim");
    expect(sql).toContain("Unshakeable");
    expect(sql).toContain("Sunday Worship");
    expect(sql).toContain("General Fund");
  });

  test("seed SQL has theme config", () => {
    const sql = readFileSync(join(SCAFFOLD, "schema/seed.sql"), "utf-8");
    expect(sql).toContain("theme");
    expect(sql).toContain("Fraunces");
    expect(sql).toContain("Manrope");
  });
});

describe("template.json metadata", () => {
  const meta = JSON.parse(readFileSync(join(import.meta.dir, "..", "template.json"), "utf-8"));

  test("has required fields", () => {
    expect(meta.name).toBe("Church");
    expect(meta.slug).toBe("church");
    expect(meta.version).toBeTruthy();
    expect(meta.description.length).toBeGreaterThan(20);
    expect(meta.author.name).toBeTruthy();
  });

  test("stats match scaffold", () => {
    expect(meta.stats.entities).toBe(19);
    expect(meta.stats.pages).toBe(16);
    expect(meta.stats.adminViews).toBe(19);
    expect(meta.stats.sampleRecords).toBe(41);
  });
});
