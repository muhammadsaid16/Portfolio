// Footer — minimal: mark, nav echoes, copyright. Nothing else.

const NAV = [
  { href: "#work", label: "Work" },
  { href: "#stack", label: "Stack" },
  { href: "#credentials", label: "Credentials" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-line)] px-6 py-10 md:px-10">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="font-display flex h-6 w-6 items-center justify-center rounded-[5px] border border-white/15 bg-[#0c0c0c] text-[13px] italic leading-none text-white"
          >
            H
          </span>
          <span className="font-display text-sm italic tracking-tight text-white">Hyro</span>
        </div>

        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {NAV.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                className="text-xs text-muted transition-colors hover:text-white"
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="font-mono text-[11px] text-faint">
          © {new Date().getFullYear()} Hyro — built with Next.js
        </p>
      </div>
    </footer>
  );
}
