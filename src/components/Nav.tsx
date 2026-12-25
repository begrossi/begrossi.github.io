import Link from "next/link";
import LiveClock from "./LiveClock";
import MobileMenu from "./MobileMenu";
import NavLinks from "./NavLinks";
import ThemeToggle from "./ThemeToggle";

export default function Nav() {
  return (
    <nav className="sticky top-0 z-50 border-b border-line bg-paper">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="shrink-0 whitespace-nowrap font-wordmark text-2xl italic leading-none">
          Bruno Grossi
        </Link>
        <NavLinks />
        <div className="flex items-center gap-2">
          <LiveClock />
          <ThemeToggle />
          <MobileMenu />
        </div>
      </div>
    </nav>
  );
}
