import { Container } from "../components/ui/Container";
import { DemoVideo } from "../components/ui/DemoVideo";
import { SectionTitle } from "../components/ui/SectionTitle";
import { projects, type Project } from "../data/profile";

const cardClass = `
  group
  rounded-2xl
  border border-neutral-200
  bg-white
  p-6
  transition

  dark:border-white/10
  dark:bg-neutral-900
`;

const linkCardClass = `
  hover:-translate-y-0.5
  hover:shadow-sm
  dark:hover:shadow-black/40
`;

function ProjectBody({ p }: { p: Project }) {
  return (
    <>
      <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
        {p.title}
        {p.href && (
          <span className="ml-1 text-sm opacity-0 transition group-hover:opacity-60 dark:group-hover:opacity-70">
            ↗
          </span>
        )}
      </h3>

      <p className="mt-2 text-neutral-600 dark:text-neutral-300">
        {p.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {p.tags.map((t) => (
          <span
            key={t}
            className="
              rounded-full
              bg-neutral-100
              px-3 py-1
              text-xs
              text-neutral-700

              dark:bg-white/10
              dark:text-neutral-200
            "
          >
            {t}
          </span>
        ))}
      </div>
    </>
  );
}

function ProjectCard({ p }: { p: Project }) {
  // Proyecto con video de demo: misma columna que el resto, video tipo celular al costado (en pantallas grandes).
  if (p.video) {
    const Wrapper = p.href ? "a" : "article";
    const linkProps = p.href
      ? { href: p.href, target: "_blank", rel: "noopener noreferrer" }
      : {};

    return (
      <Wrapper
        {...linkProps}
        className={`${cardClass} ${p.href ? linkCardClass : ""} lg:flex lg:items-center lg:gap-6`}
      >
        <figure className="mx-auto mb-6 w-full max-w-[200px] shrink-0 lg:mx-0 lg:mb-0 lg:max-w-[170px]">
          <div className="overflow-hidden rounded-[1.5rem] border-4 border-neutral-900 bg-black shadow-sm dark:border-neutral-700">
            <DemoVideo
              src={p.video}
              label={`Demo del proyecto ${p.title}: un cliente consulta servicios por WhatsApp, pide un turno y el bot lo reserva`}
            />
          </div>
          <figcaption className="mt-2 text-center text-xs text-neutral-500 dark:text-neutral-400">
            Conversación real en WhatsApp, acelerada.
          </figcaption>
        </figure>

        <div className="min-w-0">
          <ProjectBody p={p} />
        </div>
      </Wrapper>
    );
  }

  const Wrapper = p.href ? "a" : "article";
  const linkProps = p.href
    ? { href: p.href, target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Wrapper {...linkProps} className={`${cardClass} ${p.href ? linkCardClass : ""}`}>
      {p.image && (
        <div className="mb-4 overflow-hidden rounded-xl border border-neutral-200 dark:border-white/10">
          <img
            src={`${p.image}-640.webp`}
            srcSet={`${p.image}-640.webp 640w, ${p.image}-1280.webp 1280w`}
            sizes="(min-width: 640px) calc(50vw - 4rem), calc(100vw - 5rem)"
            alt={`Preview del proyecto ${p.title}`}
            className="
              h-40 w-full
              object-cover object-top
              transition-transform duration-300
              group-hover:scale-[1.03]
            "
            loading="lazy"
            decoding="async"
          />
        </div>
      )}

      <ProjectBody p={p} />
    </Wrapper>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-16 bg-white dark:bg-neutral-950">
      <Container>
        <SectionTitle
          title="Proyectos"
          subtitle="Proyectos reales, en producción o en uso diario."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </div>
      </Container>
    </section>
  );
}
