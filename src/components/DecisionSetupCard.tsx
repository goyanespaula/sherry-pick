export function DecisionSetupCard() {
  return (
    <section aria-label="Decision input form">
      <div className="relative z-10 flex h-full flex-col items-center justify-center gap-4 p-12">
        <button className="rounded-full bg-white/20 px-6 py-3 text-white backdrop-blur">Yes</button>
        <button className="rounded-full bg-white/20 px-6 py-3 text-white backdrop-blur">No</button>
      </div>
    </section>
  );
}
