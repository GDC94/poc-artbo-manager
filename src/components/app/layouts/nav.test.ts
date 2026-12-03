import { describe, expect, it } from "vitest";

import { getNavItems, isNavItemActive, NAV_ITEMS } from "./nav";

describe("participant nav", () => {
  const participants = NAV_ITEMS.find((item) => item.label === "Participantes");

  it("lists Participantes under Organiza tu participación, after Documentos de ARTBO", () => {
    expect(participants).toMatchObject({ href: "/participantes", section: "Organiza tu participación" });
    const labels = getNavItems("/").map((item) => item.label);
    expect(labels.indexOf("Participantes")).toBe(labels.indexOf("Documentos de ARTBO") + 1);
  });

  it("stays active on the registration forms", () => {
    expect(isNavItemActive("/participantes", participants!)).toBe(true);
    expect(isNavItemActive("/participantes/nacionales", participants!)).toBe(true);
    expect(isNavItemActive("/documentos", participants!)).toBe(false);
  });
});
