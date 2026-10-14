import test from "node:test";
import assert from "node:assert/strict";

import { experiences } from "../src/data/experience.ts";
import { getProjectBySlug, projects } from "../src/data/projects.ts";

test("projects follow resume order: Canopi, Omni-Assist, hand, then Scroll Wizard", () => {
  assert.deepEqual(
    projects.slice(0, 4).map((project) => project.slug),
    ["canopi", "autonomous-wheelchair", "robotic-hand", "scroll-wizard"],
  );
});

test("VEX Drawing Robot is no longer a project", () => {
  assert.equal(
    projects.some((project) => project.slug === "vex-drawing-robot"),
    false,
  );
  assert.equal(getProjectBySlug("vex-drawing-robot"), undefined);
});

test("experiences follow resume order: Hestus, UW research, UWFE", () => {
  assert.deepEqual(
    experiences.map(({ slug, company, role, href }) => ({
      slug,
      company,
      role,
      href,
    })),
    [
      {
        slug: "hestus",
        company: "Hestus (YC S24)",
        role: "Software Development Intern",
        href: "https://www.hestus.co/",
      },
      {
        slug: "judo-research",
        company: "University of Waterloo",
        role: "Undergraduate Research Assistant",
        href: "/experience/judo-research",
      },
      {
        slug: "uwfe",
        company: "UWFE",
        role: "Firmware & Suspension Team Member",
        href: "/experience/uwfe",
      },
    ],
  );
  assert.equal(experiences[0].description, "Data + tooling.");
});
