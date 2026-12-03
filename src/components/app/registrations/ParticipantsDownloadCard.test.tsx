// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ToastProvider } from "@/components/app/shared/ToastProvider";
import { addRegistration } from "@/lib/registrations/storage";

import { ParticipantsDownloadCard } from "./ParticipantsDownloadCard";

const renderCard = () =>
  render(
    <ToastProvider>
      <ParticipantsDownloadCard />
    </ToastProvider>,
  );

describe("ParticipantsDownloadCard", () => {
  const createObjectURL = vi.fn<(blob: Blob) => string>(() => "blob:participants");
  const revokeObjectURL = vi.fn();
  let clicked: HTMLAnchorElement[] = [];

  beforeEach(() => {
    window.localStorage.clear();
    clicked = [];
    createObjectURL.mockClear();
    URL.createObjectURL = createObjectURL;
    URL.revokeObjectURL = revokeObjectURL;
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (this: HTMLAnchorElement) {
      clicked.push(this);
    });
  });
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("shows the title and the Descargar button", () => {
    renderCard();
    expect(screen.getByText("Descargar información de los participantes")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Descargar" })).toBeTruthy();
  });

  it("downloads an xlsx with every registration", () => {
    addRegistration({ kind: "national", firstName: "Ana", lastName: "Gómez" });
    addRegistration({ kind: "international", firstName: "John", lastName: "Doe" });
    renderCard();
    fireEvent.click(screen.getByRole("button", { name: "Descargar" }));

    expect(clicked).toHaveLength(1);
    expect(clicked[0].download).toMatch(/^participantes-artbo-\d{4}-\d{2}-\d{2}\.xlsx$/);
    const blob = createObjectURL.mock.calls[0][0];
    expect(blob.type).toBe("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
  });

  it("tells the admin when nobody has registered yet instead of downloading", () => {
    renderCard();
    fireEvent.click(screen.getByRole("button", { name: "Descargar" }));
    expect(clicked).toHaveLength(0);
    expect(screen.getByText("Todavía no hay participantes inscritos")).toBeTruthy();
  });
});
