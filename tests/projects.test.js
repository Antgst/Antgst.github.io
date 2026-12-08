import assert from "node:assert/strict";
import test from "node:test";
import { projects } from "../src/data/projects.js";

const requiredText = ["id", "title", "eyebrow", "context", "objective", "shows", "angle", "visualLabel"];

test("Chaque projet possède un identifiant unique et des textes utilisables", () => {
  assert.ok(projects.length > 0);
  assert.equal(new Set(projects.map(({ id }) => id)).size, projects.length);
  for (const project of projects) {
    for (const key of requiredText) {
      assert.equal(typeof project[key], "string", `${project.id}: ${key}`);
      assert.ok(project[key].trim(), `${project.id}: ${key}`);
    }
  }
});

test("Badges et couleurs sont compatibles avec le rendu des cartes", () => {
  for (const project of projects) {
    assert.ok(Array.isArray(project.tags) && project.tags.length > 0);
    assert.equal(new Set(project.tags).size, project.tags.length);
    assert.ok(project.tags.every((tag) => typeof tag === "string" && tag.trim()));
    for (const key of ["accent", "secondary"]) {
      assert.match(project[key], /^#[0-9a-f]{6}$/i, `${project.id}: ${key}`);
    }
  }
});

test("Les liens de projets sont absents ou des URL HTTPS sans identifiants", () => {
  for (const project of projects) {
    for (const key of ["githubUrl", "demoUrl"]) {
      const value = project[key];
      if (value === null) continue;
      assert.equal(typeof value, "string");
      const url = new URL(value);
      assert.equal(url.protocol, "https:");
      assert.equal(url.username, "");
      assert.equal(url.password, "");
      if (key === "githubUrl") assert.equal(url.hostname, "github.com");
    }
  }
});

test("KERNO reste le premier projet, sans lien privé ni démo inventée", () => {
  const project = projects[0];
  assert.equal(project.id, "saas-b2b-marketplace");
  assert.equal(project.title, "KERNO");
  assert.equal(project.githubUrl, null);
  assert.equal(project.demoUrl, null);
  assert.match(project.status, /privé/i);
});

test("Les deux projets Holberton pointent vers leur organisation publique", () => {
  const expected = new Map([
    ["hbnb", "https://github.com/Antgst-Holberton/holbertonschool-hbnb"],
    ["simple-shell", "https://github.com/Antgst-Holberton/holbertonschool-simple_shell"],
  ]);
  for (const [id, url] of expected) {
    assert.equal(projects.find((project) => project.id === id)?.githubUrl, url);
  }
});
