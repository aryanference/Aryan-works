import { profile } from "@/lib/data";

export default function AnnouncementBar() {
  return (
    <div className="bg-ink px-4 py-2 text-center text-[12px] font-medium tracking-wide text-white/90">
      {profile.availability}
    </div>
  );
}
