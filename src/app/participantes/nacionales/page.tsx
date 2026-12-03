import { PageGreeting } from "@/components/app/layouts/PageGreeting";
import { RegistrationForm } from "@/components/app/registrations/RegistrationForm";
import { Breadcrumb } from "@/components/app/shared/Breadcrumb";

export default function ArtistasNacionalesPage() {
  return (
    <>
      <PageGreeting
        subtitle="Encuentra toda la información relevante sobre tu participación en ARTBO"
        breadcrumb={<Breadcrumb items={[{ label: "Participantes", href: "/participantes" }, { label: "Artistas nacionales" }]} />}
      />
      <div className="mt-[33px]">
        <RegistrationForm kind="national" />
      </div>
    </>
  );
}
