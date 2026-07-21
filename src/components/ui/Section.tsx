import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

interface Props {
  id: string;
  n: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children: React.ReactNode;
}

// Consistent section shell: numbered mono eyebrow + display heading + intro.
export function Section({ id, n, eyebrow, title, intro, children }: Props) {
  return (
    <section id={id} className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 md:px-8 md:py-32">
      <Reveal>
        <Eyebrow n={n}>{eyebrow}</Eyebrow>
        <h2 className="mt-5 max-w-3xl font-display text-3xl font-bold leading-[1.05] tracking-tight text-white md:text-5xl">
          {title}
        </h2>
        {intro && <p className="mt-5 max-w-[60ch] text-body md:text-lg">{intro}</p>}
      </Reveal>
      <div className="mt-14">{children}</div>
    </section>
  );
}
