import { SherryLiquid } from "./SherryLiquid";
import { DecisionSetupCard } from "./DecisionSetupCard";

export function SherryGlass() {
  return (
    <section>
      <div
        aria-hidden="true"
        className="flex flex-col items-center [--glass-width:min(80vw,45rem)]"
      >
        <SherryBowl>
          <SherryLiquid />
          <DecisionSetupCard />
        </SherryBowl>

        <SherryStem />
        <SherryBase />
      </div>
    </section>
  );
}

const GLASS_GLOW = `
  inset 0 0 2rem rgba(246, 215, 122,0.1),
  0 0 0.5rem rgba(255,255,255,0.2)
`;

function SherryBowl({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="
        relative
        h-[calc(var(--glass-width)*0.8)]
        w-(--glass-width)
        overflow-hidden
        rounded-b-[50%]

        bg-linear-to-b
        from-sherry/80
        via-sherry-dark/80
        to-sherry-night/80
      "
      style={{ boxShadow: GLASS_GLOW }}
    >
      {children}
    </div>
  );
}

function SherryStem() {
  return (
    <div className="h-[calc(var(--glass-width)*0.2)] w-[calc(var(--glass-width)*0.1)] rounded-b-lg bg-zinc-900 " />
  );
}

function SherryBase() {
  return (
    <div className="mt-[calc(-0.05*var(--glass-width))] h-[calc(var(--glass-width)*0.1)] w-[calc(var(--glass-width)*0.5)] rounded-[50%] bg-zinc-900/90" />
  );
}
