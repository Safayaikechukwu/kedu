import { copy } from "@/lib/copy";

/** Intrinsic size plus display height, so emblems and wordmarks read at similar weight. */
type LabVisual = { src: string; width: number; height: number; displayHeight: number };

const visuals: Record<string, LabVisual> = {
  "university-of-leeds": { src: "/science-logos/university-of-leeds.svg", width: 1923, height: 261, displayHeight: 18 },
  who: { src: "/science-logos/who.svg", width: 588, height: 180, displayHeight: 28 },
  unicef: { src: "/science-logos/unicef.svg", width: 131, height: 32, displayHeight: 24 },
  "j-pal": { src: "/science-logos/j-pal.svg", width: 230, height: 69, displayHeight: 28 },
  "uc-berkeley": { src: "/science-logos/uc-berkeley.svg", width: 215, height: 68, displayHeight: 28 },
  oecd: { src: "/science-logos/oecd.png", width: 372, height: 90, displayHeight: 24 },
  unep: { src: "/science-logos/unep.svg", width: 4819, height: 5663, displayHeight: 34 },
  "world-bank": { src: "/science-logos/world-bank.svg", width: 312, height: 63, displayHeight: 24 },
  "ellen-macarthur": { src: "/science-logos/ellen-macarthur.svg", width: 200, height: 42, displayHeight: 26 },
};

function LogoMark({ mark, name }: { mark: string; name: string }) {
  const visual = visuals[mark];
  if (!visual) return null;

  return (
    <span className="inline-flex h-11 items-center px-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={visual.src}
        alt={name}
        width={visual.width}
        height={visual.height}
        style={{ height: visual.displayHeight, width: "auto" }}
        className="object-contain brightness-0 opacity-80"
        draggable={false}
      />
    </span>
  );
}

function Dot() {
  return (
    <span
      className="mx-2.5 h-[3px] w-[3px] shrink-0 rounded-full bg-[#cfcfc9] sm:mx-3.5"
      aria-hidden="true"
    />
  );
}

export function ScienceProof() {
  const { line, labs } = copy.scienceProof;
  const loop = [...labs, ...labs];

  return (
    <div className="w-full pt-14 sm:pt-16" aria-label={line}>
      <p className="text-center text-[14px] font-normal leading-5 text-black/55">
        {line}
      </p>

      <div className="science-logo-marquee relative mt-3.5 overflow-hidden sm:mt-4">
        <ul className="science-logo-marquee-track flex w-max items-center py-0.5">
          {loop.map((lab, index) => (
            <li
              key={`${lab.mark}-${index}`}
              className="flex shrink-0 items-center"
              aria-hidden={index >= labs.length ? true : undefined}
            >
              {index > 0 ? <Dot /> : null}
              <LogoMark mark={lab.mark} name={lab.name} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
