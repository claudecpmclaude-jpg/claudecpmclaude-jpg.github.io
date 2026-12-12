import { test } from "node:test";
import assert from "node:assert/strict";
import {
  AREAS,
  PROFILE,
  PROJECTS,
  contactLinks,
  demoUrl,
  filterFromHash,
  projectsIn,
  repoUrl,
} from "../src/content.js";

test("every project has a unique repo, a known area and a stack", () => {
  const repos = new Set(PROJECTS.map((p) => p.repo));
  assert.equal(repos.size, PROJECTS.length);
  for (const p of PROJECTS) {
    assert.ok(p.area in AREAS && p.area !== "all", p.repo);
    assert.match(p.repo, /^[a-z0-9-]+$/);
    assert.ok(p.stack.length > 0 && p.summary.length > 20, p.repo);
  }
});

test("profile text never claims a seniority it does not have", () => {
  const text = JSON.stringify({ PROFILE, PROJECTS }).toLowerCase();
  assert.doesNotMatch(text, /\bsenior\b|\byears of experience\b/);
});

test("projectsIn filters by area and 'all' returns everything", () => {
  assert.equal(projectsIn("all").length, PROJECTS.length);
  const web = projectsIn("web");
  assert.ok(web.length > 0);
  assert.ok(web.every((p) => p.area === "web"));
  assert.deepEqual(projectsIn("nope"), []);
});

test("links point at the GitHub account", () => {
  assert.equal(repoUrl("go-kvstore"), "https://github.com/claudecpmclaude-jpg/go-kvstore");
  assert.equal(
    demoUrl("restaurant-site"),
    "https://claudecpmclaude-jpg.github.io/restaurant-site/",
  );
});

test("filterFromHash reads known areas and ignores anything else", () => {
  assert.equal(filterFromHash("#projects/data"), "data");
  assert.equal(filterFromHash("#projects/all"), "all");
  assert.equal(filterFromHash("#projects/evil<script>"), "all");
  assert.equal(filterFromHash("#projects/constructor"), "all");
  assert.equal(filterFromHash(""), "all");
  assert.equal(filterFromHash(undefined), "all");
});

test("contactLinks hides empty or malformed contact details", () => {
  assert.deepEqual(
    contactLinks({ github: "someone", email: "", linkedin: "" }).map((l) => l.label),
    ["GitHub"],
  );
  const full = contactLinks({
    github: "someone",
    email: "me@example.com",
    linkedin: "https://www.linkedin.com/in/some-one/",
  });
  assert.deepEqual(
    full.map((l) => [l.label, l.href]),
    [
      ["GitHub", "https://github.com/someone"],
      ["LinkedIn", "https://www.linkedin.com/in/some-one/"],
      ["Email", "mailto:me@example.com"],
    ],
  );
  assert.equal(full[1].text, "linkedin.com/in/some-one");
  const bad = contactLinks({
    github: "someone",
    email: "not an email",
    linkedin: "javascript:alert(1)",
  });
  assert.equal(bad.length, 1);
});
