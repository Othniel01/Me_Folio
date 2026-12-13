import Link from "next/link";
import type { ReactNode } from "react";
import { FadeIn, RevealLine, UnderlineLink } from "./_components/motion";

const nav = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
];

const contact = [
  { href: "mailto:othnielabalaka@gmail.com", label: "Email" },
  { href: "https://github.com/Othniel01", label: "GitHub" },
  {
    href: "https://www.linkedin.com/in/othniel-abalaka-885b50243/",
    label: "LinkedIn",
  },
];

function Label({ children }: { children: ReactNode }) {
  return <p className="mb-2 text-ink-muted">{children}</p>;
}

export default function Home() {
  return (
    <div className="relative flex min-h-svh flex-1 flex-col overflow-x-clip">
      <FadeIn delay={0.7}>
        <header className="grid grid-cols-12 gap-x-(--gutter) px-(--frame) pt-(--frame) text-micro">
          <div className="col-span-7 md:col-span-3">
            <Link href="/" className="font-medium">
              Othniel Abalaka
            </Link>
            <p className="text-ink-muted md:hidden">Software &amp; Data Engineer</p>
          </div>

          <p className="hidden md:col-span-3 md:col-start-4 md:block lg:col-start-5">
            Software &amp; Data Engineer
          </p>

          <p className="hidden md:col-span-2 md:col-start-7 md:block lg:col-start-8">
            Abuja, Nigeria
            <span className="block text-ink-muted tabular-nums">9.07° N, 7.49° E</span>
          </p>

          <nav aria-label="Primary" className="col-span-5 justify-self-end md:col-span-3 md:col-start-10">
            <ul className="flex flex-col items-end">
              {nav.map((item, i) => (
                <li key={item.href} className="flex items-start gap-1">
                  <UnderlineLink href={item.href} current={item.href === "/"} origin="right">
                    {item.label}
                  </UnderlineLink>
                  <span aria-hidden className="pt-px text-[0.625rem] leading-none text-ink-muted tabular-nums">
                    0{i + 1}
                  </span>
                </li>
              ))}
            </ul>
          </nav>
        </header>
      </FadeIn>

      <main className="mt-auto px-(--frame) pt-24 pb-(--frame) md:pt-32">
        <div className="relative">
        <h1 className="text-display font-semibold leading-[0.8] tracking-[-0.065em]">
          <RevealLine delay={0.1} className="-ml-[0.055em]">
            Othniel
          </RevealLine>
          <RevealLine delay={0.2} className="mr-[calc(var(--frame)*-1)] text-right">
            Abalaka
          </RevealLine>
        </h1>

        {/* Statement: in flow on small screens, set beside "Othniel" on large */}
        <FadeIn
          delay={0.85}
          className="mt-10 ml-[16.666%] max-w-[30ch] md:mt-14 md:ml-[41.666%] md:max-w-[34ch] lg:absolute lg:top-[0.9vw] lg:right-0 lg:m-0 lg:w-[31vw] lg:max-w-none"
        >
          <p className="text-[clamp(1.3rem,4.6vw,1.6rem)] leading-[1.14] tracking-[-0.02em] lg:text-[clamp(1.125rem,1.62vw,2.25rem)]">
            I build the data infrastructure behind production systems — pipelines that turn
            unstructured, hard-to-reach sources into data people can rely on.
          </p>
          <p className="mt-5 text-micro text-ink-muted">
            Python, SQL, Airflow, PySpark, Azure
          </p>
        </FadeIn>

        {/* Details: below on small screens, tucked beside "Abalaka" on large */}
        <div className="mt-14 grid grid-cols-2 gap-x-(--gutter) gap-y-8 text-micro md:mt-20 md:grid-cols-12 lg:absolute lg:bottom-[0.4vw] lg:left-0 lg:m-0 lg:w-[33vw] lg:grid-cols-3">
          <FadeIn delay={0.95} className="md:col-span-3 lg:col-span-1">
            <Label>Currently</Label>
            <p>Data Engineer I at Data2Bots</p>
          </FadeIn>
          <FadeIn delay={1.05} className="md:col-span-4 lg:col-span-1">
            <Label>Recent work</Label>
            <ul>
              <li>RegGraph regulatory data pipeline</li>
              <li className="mt-1">Nigerian Peace Web ETL pipelines</li>
            </ul>
          </FadeIn>
          <FadeIn delay={1.15} className="md:col-span-3 md:col-start-9 lg:col-span-1 lg:col-start-auto">
            <Label>Contact</Label>
            <ul>
              {contact.map((item) => (
                <li key={item.href}>
                  <UnderlineLink href={item.href} external={!item.href.startsWith("mailto:")}>
                    {item.label}
                  </UnderlineLink>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
        </div>
      </main>
    </div>
  );
}
