// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { ToastProvider } from "@/components/app/shared/ToastProvider";
import { readRegistrations } from "@/lib/registrations/storage";

import { RegistrationForm } from "./RegistrationForm";

const renderForm = (kind: "national" | "international" = "national") =>
  render(
    <ToastProvider>
      <RegistrationForm kind={kind} />
    </ToastProvider>,
  );

const submit = () => screen.getByRole("button", { name: "Registrarse" }) as HTMLButtonElement;
const type = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label, { exact: false }), { target: { value } });

describe("RegistrationForm", () => {
  beforeEach(() => window.localStorage.clear());
  afterEach(cleanup);

  it("keeps Registrarse disabled until every field is filled", () => {
    renderForm();
    expect(submit().disabled).toBe(true);
    type("Nombre", "Ana");
    expect(submit().disabled).toBe(true);
    type("Apellido", "Gómez");
    expect(submit().disabled).toBe(false);
  });

  it("treats whitespace-only fields as empty", () => {
    renderForm();
    type("Nombre", "Ana");
    type("Apellido", "   ");
    expect(submit().disabled).toBe(true);
  });

  it("flags a field left empty after the user leaves it", () => {
    renderForm();
    const firstName = screen.getByLabelText("Nombre", { exact: false });
    fireEvent.blur(firstName);
    expect(firstName.getAttribute("aria-invalid")).toBe("true");
    expect(screen.getByText("Completa este campo")).toBeTruthy();
  });

  it("saves the registration with its kind and clears the form", () => {
    renderForm("international");
    type("Nombre", "John");
    type("Apellido", "Doe");
    fireEvent.click(submit());
    expect(readRegistrations().map(({ kind, firstName, lastName }) => ({ kind, firstName, lastName }))).toEqual([
      { kind: "international", firstName: "John", lastName: "Doe" },
    ]);
    expect((screen.getByLabelText("Nombre", { exact: false }) as HTMLInputElement).value).toBe("");
    expect(submit().disabled).toBe(true);
  });
});
