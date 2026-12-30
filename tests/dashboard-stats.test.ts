import test from "node:test";
import assert from "node:assert/strict";
import { buildDashboardStats } from "../src/lib/dashboard-stats.ts";
import {
  COLLABORATIONS,
  OTHER_REPOS,
  PROFILE,
  PROJECTS,
} from "../src/lib/projects.ts";

const stats = buildDashboardStats({
  projects: PROJECTS,
  collaborations: COLLABORATIONS,
  otherRepos: OTHER_REPOS,
  profile: PROFILE,
});

test("counts the public portfolio index from source data", () => {
  assert.equal(stats.selectedWorks, 11);
  assert.equal(stats.collaborations, 14);
  assert.equal(stats.privateCollaborations, 10);
  assert.equal(stats.publicCollaborations, 4);
  assert.equal(stats.publicRepos, 27);
  assert.equal(stats.followers, 16);
  assert.equal(stats.archiveCount, 19);
});

test("counts demo links across projects and collaborations", () => {
  assert.equal(stats.projectDemoCount, 2);
  assert.equal(stats.collaborationDemoCount, 3);
  assert.equal(stats.liveLinks, 5);
});

test("derives a deterministic stack ranking", () => {
  assert.deepEqual(stats.topStack, [
    { name: "TypeScript", count: 5 },
    { name: "React", count: 3 },
    { name: "Vite", count: 3 },
    { name: "Groq", count: 2 },
    { name: "Next.js", count: 2 },
  ]);
});

test("groups indexed entries by year, newest first", () => {
  assert.deepEqual(stats.years, [
    { year: "2026", count: 21 },
    { year: "2025", count: 3 },
    { year: "2024", count: 1 },
  ]);
});
