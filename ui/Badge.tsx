export default function Badge({
  children,
  tone = "blue",
}: {
  children: React.ReactNode;
  tone?: "blue" | "gray" | "green";
}) {
  const styles = {
    blue: "border-accent/30 bg-accent/5 text-accent",
    gray: "border-line bg-surface text-muted",
    green: "border-emerald-500/30 bg-emerald-50 text-emerald-700",
  }[tone];
  return (
    <span className={"inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium " + styles}>
      {children}
    </span>
  );
}
