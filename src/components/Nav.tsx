import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/rsc", label: "RSC" },
  { href: "/ssr", label: "SSR" },
  { href: "/isr", label: "ISR" },
  { href: "/csr", label: "CSR" },
  { href: "/revalidate", label: "Revalidate" },
];

export function Nav() {
  return (
    <nav className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-4xl items-center gap-6 px-6 py-4">
        <span className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
          Next.js Rendering Demo
        </span>
        <ul className="flex flex-wrap gap-4 text-sm">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                prefetch={false}
                className="text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
