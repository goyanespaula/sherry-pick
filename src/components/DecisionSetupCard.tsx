export function DecisionSetupCard() {
  return (
    <section
      aria-labelledby="decision-setup-heading"
      className="relative flex h-full flex-col items-center justify-center px-6 py-8 text-center"
    >
      <h2
        id="decision-setup-heading"
        className="text-stargold font-(family-name:--font-cormorant) text-2xl"
      >
        Can&apos;t decide? Let sherry help you choose.
      </h2>

      <div className="mt-6 flex flex-col items-center gap-4">
        <button className="rounded-full bg-white/20 px-6 py-3 text-white backdrop-blur">Yes</button>

        <button className="rounded-full bg-white/20 px-6 py-3 text-white backdrop-blur">No</button>
      </div>
    </section>
  );
}
