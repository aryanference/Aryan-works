import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "dark";
  className?: string;
  external?: boolean;
};

export default function Button({ href, children, variant = "primary", className = "", external }: Props) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
  const styles = {
    primary: "bg-accent text-white hover:bg-[#255bc0]",
    secondary: "border border-line bg-white text-ink hover:border-[#c3ccd6] hover:bg-surface",
    dark: "bg-ink text-white hover:bg-[#2a2a2a]",
  }[variant];
  const cls = base + " " + styles + " " + className;
  const isFile = href.endsWith(".pdf");
  const isExternalLink = external || /^https?:\/\//.test(href) || /^mailto:/.test(href) || /^tel:/.test(href);
  if (isExternalLink || isFile) {
    return (
      <a
        href={href}
        target={isFile ? undefined : "_blank"}
        rel={isFile ? undefined : "noopener noreferrer"}
        className={cls}
        {...(isFile ? { download: "" } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
