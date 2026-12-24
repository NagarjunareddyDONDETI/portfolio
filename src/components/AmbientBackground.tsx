type Accent = "violet" | "indigo" | "blue";

const palette: Record<Accent, [string, string]> = {
  violet: ["#7c3aed", "#4f46e5"],
  indigo: ["#6366f1", "#2563eb"],
  blue: ["#2563eb", "#7c3aed"],
};

export default function AmbientBackground({ accent = "violet" }: { accent?: Accent }) {
  const [c1, c2] = palette[accent];
  return (
    <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[#05010f]" />
      <div
        className="animate-drift absolute -left-40 -top-40 h-[36rem] w-[36rem] rounded-full opacity-20 blur-[130px]"
        style={{ background: c1 }}
      />
      <div
        className="animate-drift-late absolute -bottom-48 -right-40 h-[34rem] w-[34rem] rounded-full opacity-20 blur-[130px]"
        style={{ background: c2 }}
      />
      <div className="noise-overlay" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#05010f] to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#05010f] to-transparent" />
    </div>
  );
}
