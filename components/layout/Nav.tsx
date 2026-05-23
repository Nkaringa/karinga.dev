"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Toolchain", href: "/toolchain" },
  { label: "Contact", href: "/#contact" },
];

export const Nav = () => {
  const router = useRouter();

  // Home / brand click — when already on /, strip any hash and smooth-scroll to top.
  // Uses router.replace (not window.history.replaceState) so Next.js's internal
  // router state stays in sync with the browser URL — this is what prevents the
  // /#contact#contact accumulation bug.
  const handleHomeClick = (e: React.MouseEvent) => {
    if (typeof window === "undefined") return;
    if (window.location.pathname !== "/") return;

    e.preventDefault();

    if (window.location.hash) {
      router.replace("/", { scroll: false });
    }

    window.dispatchEvent(new CustomEvent("nav:scroll-top"));
  };

  // Contact click — when already on /, set URL exactly to /#contact (never appending)
  // and dispatch a scroll-to-hash event for SmoothScroll to handle.
  const handleContactClick = (e: React.MouseEvent) => {
    if (typeof window === "undefined") return;
    if (window.location.pathname !== "/") return;

    e.preventDefault();

    if (window.location.hash !== "#contact") {
      router.replace("/#contact", { scroll: false });
    }

    window.dispatchEvent(
      new CustomEvent("nav:scroll-to-hash", { detail: "#contact" }),
    );
  };

  return (
    <nav className="top" aria-label="Main navigation">
      <Link href="/" className="brand" onClick={handleHomeClick} scroll={false}>
        Nagesh Karinga
      </Link>
      <div className="links">
        {NAV_LINKS.map((link) => {
          const onClick =
            link.href === "/"
              ? handleHomeClick
              : link.href === "/#contact"
                ? handleContactClick
                : undefined;
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClick}
              scroll={false}
            >
              {link.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default Nav;
