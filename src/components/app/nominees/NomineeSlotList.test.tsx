// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { saveNominee } from "@/lib/nominees/storage";

import { NomineeSlotList } from "./NomineeSlotList";

describe("NomineeSlotList", () => {
  beforeEach(() => window.localStorage.clear());
  afterEach(cleanup);

  it("links each of the three slots to its form", () => {
    render(<NomineeSlotList kind="international" />);
    const links = screen.getAllByRole("link");
    expect(links.map((l) => l.getAttribute("href"))).toEqual([
      "/tus-nominados/internacionales/1",
      "/tus-nominados/internacionales/2",
      "/tus-nominados/internacionales/3",
    ]);
    expect(links.map((l) => within(l).getByRole("heading").textContent)).toEqual([
      "Invitado 1",
      "Invitado 2",
      "Invitado 3",
    ]);
  });

  it("shows the registered buyer's name and Inscrito, and Sin inscribir for free slots", async () => {
    saveNominee("national", 2, {
      galleryName: "Galería Sur",
      fullName: "Ana Gómez",
      documentType: "Pasaporte",
      documentNumber: "AB123",
      city: "Medellín",
      address: "Calle 1",
      email: "ana@example.com",
      phone: "+57 300",
    });
    render(<NomineeSlotList kind="national" />);
    const [first, second, third] = screen.getAllByRole("link");

    expect(await within(second).findByText("Ana Gómez")).toBeTruthy();
    expect(within(second).getByText("Inscrito")).toBeTruthy();
    expect(within(first).getByText("Sin inscribir")).toBeTruthy();
    expect(within(third).getByText("Sin inscribir")).toBeTruthy();
  });

  it("does not show a nominee of the other kind", async () => {
    saveNominee("international", 1, {
      galleryName: "Galería Sur",
      fullName: "John Doe",
      countryCity: "España, Madrid",
      email: "john@example.com",
      phoneWithCountryCode: "+34 600",
      language: "Inglés",
    });
    render(<NomineeSlotList kind="national" />);
    expect(await screen.findAllByText("Sin inscribir")).toHaveLength(3);
    expect(screen.queryByText("John Doe")).toBeNull();
  });
});
