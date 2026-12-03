// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest";

import { addRegistration, readRegistrations, REGISTRATIONS_KEY, registrationRows } from "./storage";

describe("registrations storage", () => {
  beforeEach(() => window.localStorage.clear());

  it("starts empty", () => {
    expect(readRegistrations()).toEqual([]);
  });

  it("appends national and international registrations, trimmed", () => {
    expect(addRegistration({ kind: "national", firstName: "  Ana ", lastName: "Gómez " })).toBe(true);
    expect(addRegistration({ kind: "international", firstName: "John", lastName: "Doe" })).toBe(true);
    const stored = readRegistrations();
    expect(stored.map(({ kind, firstName, lastName }) => ({ kind, firstName, lastName }))).toEqual([
      { kind: "national", firstName: "Ana", lastName: "Gómez" },
      { kind: "international", firstName: "John", lastName: "Doe" },
    ]);
    expect(new Set(stored.map((r) => r.id)).size).toBe(2);
  });

  it("refuses a registration with an empty field", () => {
    expect(addRegistration({ kind: "national", firstName: "Ana", lastName: "   " })).toBe(false);
    expect(readRegistrations()).toEqual([]);
  });

  it("ignores a corrupt stored value", () => {
    window.localStorage.setItem(REGISTRATIONS_KEY, "{not json");
    expect(readRegistrations()).toEqual([]);
  });

  it("turns registrations into spreadsheet rows with a header", () => {
    const rows = registrationRows([
      { id: "1", kind: "international", firstName: "John", lastName: "Doe", createdAt: "2026-12-03T15:04:00.000Z" },
    ]);
    expect(rows[0]).toEqual(["Tipo", "Nombre", "Apellido", "Fecha de inscripción"]);
    expect(rows[1].slice(0, 3)).toEqual(["Internacional", "John", "Doe"]);
    expect(rows[1][3]).toMatch(/^2026-12-0\d \d{2}:\d{2}$/);
  });
});
