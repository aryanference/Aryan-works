export default function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p
      className={
        "text-[11px] font-semibold uppercase tracking-[0.18em] " +
        (dark ? "text-accent" : "text-accent")
      }
    >
      {children}
    </p>
  );
}
