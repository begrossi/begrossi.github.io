import Link from "next/link";
import Icon from "./Icon";

export default function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  const className =
    "inline-flex items-center gap-2 text-sm font-medium text-accent underline-offset-4 hover:underline";
  return href.startsWith("http") ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <Icon name="arrow-up-right" />
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
      <Icon name="arrow-right" />
    </Link>
  );
}
