export default function GlowBlobs({ variant = "hero" }: { variant?: "hero" | "section" }) {
  if (variant === "section") {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-primary/20 blur-3xl animate-blob" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-accent/15 blur-3xl animate-float-delay" />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute left-1/2 top-[-10%] h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-primary/25 blur-[100px] animate-blob" />
      <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-secondary/25 blur-[90px] animate-float" />
      <div className="absolute -right-24 bottom-[-10%] h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-[90px] animate-float-delay" />
    </div>
  );
}
