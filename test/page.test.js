import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { loadPage } from "./dom.js";

let window;
let PROJECTS;
before(async () => {
  window = loadPage("http://localhost/#projects/systems");
  window.matchMedia = () => ({ matches: false });
  globalThis.matchMedia = window.matchMedia;
  globalThis.history = window.history;
  globalThis.location = window.location;
  ({ PROJECTS } = await import("../src/content.js"));
  await import("../src/main.js");
});
after(() => window.close());

const $ = (s) => window.document.querySelector(s);
const $$ = (s) => [...window.document.querySelectorAll(s)];

test("hero shows the profile", () => {
  assert.equal($("#hero-title").textContent, "Kevin Luis Rodríguez Morejón");
  assert.equal($("#project-count").textContent, String(PROJECTS.length));
  assert.equal($("#hero-github").href, "https://github.com/claudecpmclaude-jpg");
});

test("filter from the address is applied on load", () => {
  const cards = $$("#project-list > li");
  assert.ok(cards.length > 0);
  assert.ok(cards.every((c) => c.dataset.area === "systems"));
  assert.equal($('#filters [data-area="systems"]').getAttribute("aria-pressed"), "true");
});

test("clicking a filter re-renders the list and updates the address", () => {
  $('#filters [data-area="all"]').click();
  assert.equal($$("#project-list > li").length, PROJECTS.length);
  assert.match($("#result-count").textContent, /all \d+ projects/);
  $('#filters [data-area="mobile"]').click();
  assert.equal($$("#project-list > li").length, 1);
  assert.match($("#result-count").textContent, /1 Mobile project$/);
  assert.equal(window.location.hash, "#projects/mobile");
});

test("website projects link to a live demo, others only to code", () => {
  $('#filters [data-area="all"]').click();
  const card = (name) => $$("#project-list h3").find((h) => h.textContent === name).parentElement;
  assert.deepEqual(
    [...card("Restaurant Site").querySelectorAll(".links a")].map((a) => a.textContent),
    ["Code", "Live demo"],
  );
  assert.deepEqual(
    [...card("go-kvstore").querySelectorAll(".links a")].map((a) => a.textContent),
    ["Code"],
  );
});

test("theme toggle switches and remembers the choice", () => {
  const toggle = $("#theme-toggle");
  assert.equal(window.document.documentElement.dataset.theme, "light");
  toggle.click();
  assert.equal(window.document.documentElement.dataset.theme, "dark");
  assert.equal(toggle.getAttribute("aria-pressed"), "true");
  assert.equal(window.localStorage.getItem("kevin-theme"), "dark");
});

test("contact lists GitHub, LinkedIn and email", () => {
  assert.deepEqual(
    $$("#contact-list .label").map((l) => l.textContent),
    ["GitHub", "LinkedIn", "Email"],
  );
});
