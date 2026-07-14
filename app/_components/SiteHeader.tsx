import Link from "next/link";

type ActiveKey = "home" | "assessment" | "concepts" | "about";

const navItems: { key: ActiveKey; label: string; href?: string }[] = [
  { key: "home", label: "五阶段", href: "/#map" },
  { key: "assessment", label: "自测", href: "/assessment" },
  { key: "concepts", label: "概念库", href: "/concepts" },
  { key: "about", label: "关于", href: "/about" },
];

export default function SiteHeader({ active }: { active?: ActiveKey }) {
  return (
    <header className="sticky top-0 z-20 border-b border-intj-100/60 glass">
      <div className="container-page flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-2 font-medium text-intj-900">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-intj-600 text-[11px] font-semibold text-white">
            IN
          </span>
          INTJ 成长地图
        </Link>
        <nav className="flex gap-5 text-sm sm:gap-7">
          {navItems.map((n) => {
            const isActive = active === n.key;
            const cls = isActive
              ? "font-medium text-intj-900"
              : "text-intj-600 transition hover:text-intj-900";
            return n.href ? (
              <Link key={n.key} href={n.href} className={cls}>
                {n.label}
              </Link>
            ) : (
              <span key={n.key} className="cursor-default text-gray-300">
                {n.label}
              </span>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
