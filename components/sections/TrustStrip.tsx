import { trustMarks } from "@/lib/data";

export default function TrustStrip() {
  return (
    <section aria-label="Credentials" className="border-b border-line bg-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-px bg-line sm:grid-cols-3">
          {trustMarks.map((mark, i) => (
            <div
              key={mark + "-" + i}
              className="flex h-20 items-center justify-center bg-white px-4 text-center text-[13px] font-medium tracking-wide text-muted/80"
            >
              {mark}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
