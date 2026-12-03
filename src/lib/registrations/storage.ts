import { readLocal, writeLocal } from "@/lib/storage/local";

export type ArtistKind = "national" | "international";

export type Registration = {
  id: string;
  kind: ArtistKind;
  firstName: string;
  lastName: string;
  /** ISO timestamp of the moment the form was sent. */
  createdAt: string;
};

export type RegistrationInput = Pick<Registration, "kind" | "firstName" | "lastName">;

export const REGISTRATIONS_KEY = "artbo:registrations:v1";

export const ARTIST_KIND_LABELS: Record<ArtistKind, string> = {
  national: "Nacional",
  international: "Internacional",
};

function isRegistration(value: unknown): value is Registration {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.id === "string" &&
    (v.kind === "national" || v.kind === "international") &&
    typeof v.firstName === "string" &&
    typeof v.lastName === "string" &&
    typeof v.createdAt === "string"
  );
}

function isRegistrationList(value: unknown): value is Registration[] {
  return Array.isArray(value) && value.every(isRegistration);
}

/** Every artist who signed up from this browser, oldest first. */
export function readRegistrations(): Registration[] {
  return readLocal(REGISTRATIONS_KEY, [], isRegistrationList);
}

/** Stores a new sign-up. Returns false when a field is empty or storage rejected the write. */
export function addRegistration(input: RegistrationInput): boolean {
  const firstName = input.firstName.trim();
  const lastName = input.lastName.trim();
  if (!firstName || !lastName) return false;
  const next: Registration = {
    id: crypto.randomUUID(),
    kind: input.kind,
    firstName,
    lastName,
    createdAt: new Date().toISOString(),
  };
  return writeLocal(REGISTRATIONS_KEY, [...readRegistrations(), next]);
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Local "YYYY-MM-DD HH:mm", readable in a spreadsheet cell. */
function formatTimestamp(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/** Header plus one row per registration, ready for `buildXlsx`. */
export function registrationRows(registrations: Registration[]): string[][] {
  return [
    ["Tipo", "Nombre", "Apellido", "Fecha de inscripción"],
    ...registrations.map((r) => [ARTIST_KIND_LABELS[r.kind], r.firstName, r.lastName, formatTimestamp(r.createdAt)]),
  ];
}
