"use client";

import { useState } from "react";

import { CARD_SURFACE_CLASSNAME } from "@/components/app/shared/cardSurface";
import { FIELD_BOX_CLASSNAME } from "@/components/app/shared/fieldFocus";
import { FormField, FormSection } from "@/components/app/shared/FormLayout";
import { RequiredMark } from "@/components/app/shared/RequiredMark";
import { useToast } from "@/components/app/shared/ToastProvider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { addRegistration, type ArtistKind } from "@/lib/registrations/storage";
import { cn } from "@/lib/utils";

type Draft = { firstName: string; lastName: string };
type FieldName = keyof Draft;

const EMPTY_DRAFT: Draft = { firstName: "", lastName: "" };

const FIELDS: Array<{ name: FieldName; label: string; autoComplete: string }> = [
  { name: "firstName", label: "Nombre", autoComplete: "given-name" },
  { name: "lastName", label: "Apellido", autoComplete: "family-name" },
];

const isFilled = (value: string) => value.trim().length > 0;

/** Sign-up form for national or international artists; every field is required. */
export function RegistrationForm({ kind }: { kind: ArtistKind }) {
  const { toast } = useToast();
  const [draft, setDraft] = useState<Draft>(EMPTY_DRAFT);
  // A field only shows its error once the user has left it, not while they are still typing.
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});

  const complete = FIELDS.every(({ name }) => isFilled(draft[name]));

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!complete) return;
    const ok = addRegistration({ kind, ...draft });
    if (!ok) {
      toast("No se pudo guardar la inscripción en este navegador", "error");
      return;
    }
    setDraft(EMPTY_DRAFT);
    setTouched({});
    toast("Inscripción enviada");
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className={cn("rounded-lg", CARD_SURFACE_CLASSNAME, "bg-[#0f0f10]")}
    >
      <h2 className="text-2xl font-light sm:text-3xl">Inscripción</h2>

      <div className="divide-y divide-white/10">
        <FormSection label="Datos del artista">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {FIELDS.map(({ name, label, autoComplete }) => {
              const id = `registration-${name}`;
              const invalid = Boolean(touched[name]) && !isFilled(draft[name]);
              return (
                <FormField
                  key={name}
                  htmlFor={id}
                  label={
                    <>
                      {label}
                      <RequiredMark />
                    </>
                  }
                >
                  <Input
                    id={id}
                    name={name}
                    value={draft[name]}
                    maxLength={50}
                    autoComplete={autoComplete}
                    required
                    aria-required
                    aria-invalid={invalid}
                    aria-describedby={invalid ? `${id}-error` : undefined}
                    onChange={(e) => setDraft((current) => ({ ...current, [name]: e.target.value }))}
                    onBlur={() => setTouched((current) => ({ ...current, [name]: true }))}
                    className={FIELD_BOX_CLASSNAME}
                  />
                  {invalid ? (
                    <p id={`${id}-error`} className="text-xs text-destructive">
                      Completa este campo
                    </p>
                  ) : null}
                </FormField>
              );
            })}
          </div>
        </FormSection>
      </div>

      <div className="flex justify-end pt-6">
        <Button type="submit" variant="secondary" disabled={!complete} className="h-11 w-full rounded-full px-8 sm:w-auto">
          Registrarse
        </Button>
      </div>
    </form>
  );
}
