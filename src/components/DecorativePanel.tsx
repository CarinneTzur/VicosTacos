import Image from "next/image";
import { business } from "@/content/business";

export function DecorativePanel({
  children,
  image = business.images.skull,
  rotate = "",
}: {
  children: React.ReactNode;
  image?: string;
  rotate?: string;
}) {
  return (
    <div className={`poster-panel relative overflow-hidden ${rotate}`}>
      <Image
        src={image}
        alt=""
        width={180}
        height={180}
        className="pointer-events-none absolute right-2 top-2 h-24 w-24 rotate-12 object-contain opacity-20 sm:-right-8 sm:-top-8 sm:h-32 sm:w-32"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
