import Desktop from "@/components/desktop/Desktop";
import SemanticFallback from "@/components/SemanticFallback";
import { getGithubSnapshot } from "@/lib/github";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const sp = await searchParams;
  const rawOpen = typeof sp.open === "string" ? sp.open : undefined;
  const open = rawOpen === "writing" ? "notes" : rawOpen;
  const github = await getGithubSnapshot();
  return (
    <>
      <SemanticFallback />
      <Desktop openAppParam={open} github={github} />
    </>
  );
}
