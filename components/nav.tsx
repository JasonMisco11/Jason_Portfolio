const links = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-3 z-50 flex justify-center px-4">
      <nav aria-label="Main" className="glass flex items-center gap-0.5 rounded-full p-1 text-[0.9375rem]">
        <a href="#top" className="rounded-full px-3.5 py-2 font-semibold tracking-tight sm:px-4">
          Jason<span className="hidden sm:inline"> Asamoah</span>
        </a>
        {links.map((link) => (
          <a key={link.href} href={link.href} className="rounded-full px-3 py-2 hover:bg-ink/8 sm:px-4">
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
