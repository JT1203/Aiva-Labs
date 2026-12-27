export function EarthFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0E0E11]"
    >
      <div className="relative h-[320px] w-[320px] sm:h-[440px] sm:w-[440px] lg:translate-x-[22%] rounded-full border border-[#F3F3EE]/16">
        <div className="absolute inset-8 rounded-full border border-[#F3F3EE]/8" />
        <div className="absolute inset-x-0 top-1/2 h-px bg-[#F3F3EE]/10" />
        <div className="absolute inset-y-0 left-1/2 w-px bg-[#F3F3EE]/10" />
        <span className="absolute left-[54%] top-[44%] h-2 w-2 rounded-full bg-[#C6F135]" />
      </div>
    </div>
  );
}

export function NeuralFallback({ activeId = "ai" }: { activeId?: string }) {
  return <span className="sr-only">Active capability: {activeId}</span>;
}

export function ServiceObjectFallback() {
  return null;
}

export function ProcessEnergyFallback() {
  return null;
}

export function PortalFallback() {
  return null;
}
