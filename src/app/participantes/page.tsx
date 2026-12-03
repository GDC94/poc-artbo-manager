import { PageGreeting } from "@/components/app/layouts/PageGreeting";
import { ArtistKindCard } from "@/components/app/registrations/ArtistKindCard";

export default function ParticipantsPage() {
  return (
    <>
      <PageGreeting subtitle="Encuentra toda la información relevante sobre tu participación en ARTBO" />
      <section aria-labelledby="participantes" className="pt-6 lg:pt-[33px]">
        <h2 id="participantes" className="text-2xl font-medium text-white sm:text-3xl">
          Participantes
        </h2>
        <ul className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <li>
            <ArtistKindCard
              title="Artistas nacionales"
              href="/participantes/nacionales"
              image={{
                src: "/participantes/sala-nacionales.jpg",
                alt: "Sala de museo con un gran cuadro renacentista sobre una pared verde y una escultura de bronce al centro",
              }}
            />
          </li>
          <li>
            <ArtistKindCard
              title="Artistas internacionales"
              href="/participantes/internacionales"
              image={{
                src: "/participantes/sala-internacionales.jpg",
                alt: "Visitante observando pinturas enmarcadas en una sala de paredes grises",
              }}
            />
          </li>
        </ul>
      </section>
    </>
  );
}
