import { PageGreeting } from "@/components/app/layouts/PageGreeting";
import { RegistrationForm } from "@/components/app/registrations/RegistrationForm";
import { Breadcrumb } from "@/components/app/shared/Breadcrumb";

export default function ArtistasInternacionalesPage() {
  return (
    <>
      <PageGreeting
        subtitle="Encuentra toda la información relevante sobre tu participación en ARTBO"
        breadcrumb={<Breadcrumb items={[{ label: "Participantes", href: "/participantes" }, { label: "Artistas internacionales" }]} />}
      />
      <div className="mt-[33px]">
        <RegistrationForm kind="international" />
      </div>
    </>
  );
}
