import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type Props = {
  title: string;
  href: string;
  image: { src: string; alt: string };
};

/** Entry card of `/participantes`: one per artist kind, leading to its sign-up form. Same frame as `ArticleCard`. */
export function ArtistKindCard({ title, href, image }: Props) {
  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0f0f10] outline-none transition-colors hover:border-white/25 focus-visible:ring-2 focus-visible:ring-[#0071e3]"
    >
      {/* One shared panoramic frame (the photos are ~2.3:1), so both cards match in size without cropping. */}
      <div className="relative aspect-[1540/674] w-full overflow-hidden bg-[#18181b]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1280px) 460px, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex items-center justify-between gap-3 p-4">
        <h3 className="text-base font-medium leading-tight text-white sm:text-lg">{title}</h3>
        <ArrowRight
          aria-hidden
          strokeWidth={1.5}
          className="size-5 shrink-0 text-white/60 transition-transform group-hover:translate-x-0.5 group-hover:text-white"
        />
      </div>
    </Link>
  );
}
