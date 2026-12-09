import { Container } from "../components/ui/Container";
import { profile } from "../data/profile";

export function Hero() {
  return (
    <section className="py-12 sm:py-16">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto]">
          
          {/* ===== Columna izquierda: texto ===== */}
          <div>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">{profile.location}</p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              {profile.name}
              <span className="block mt-3 text-2xl text-neutral-500 sm:text-3xl dark:text-neutral-400">
                {profile.role}
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg text-neutral-600 dark:text-neutral-300">
              {profile.headline}
            </p>

            <a
              href={`mailto:${profile.email}?subject=${encodeURIComponent("Propuesta de trabajo")}`}
              className="
                mt-8 inline-flex items-center gap-2
                rounded-full
                border border-emerald-200
                bg-emerald-50
                px-4 py-1.5
                text-sm font-medium
                text-emerald-700
                transition-colors
                duration-200
                hover:bg-emerald-100
                dark:border-emerald-500/30
                dark:bg-emerald-500/10
                dark:text-emerald-300
                dark:hover:bg-emerald-500/20
              "
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {profile.availability}
            </a>

            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="
                  rounded-xl
                  bg-neutral-900
                  px-5 py-3
                  text-sm font-medium
                  text-white
                  shadow-sm
                  transition-all
                  duration-200
                  hover:-translate-y-0.5
                  hover:shadow-md
                  hover:bg-neutral-800
                  dark:bg-white
                  dark:text-neutral-900
                  dark:hover:bg-neutral-200
                "
              >
                Contactarme
              </a>

              <a
                href={profile.cvUrl}
                download
                className="
                  rounded-xl
                  border border-neutral-900
                  bg-white
                  px-5 py-3
                  text-sm font-medium
                  text-neutral-900
                  transition-all
                  duration-200
                  hover:bg-neutral-50
                  hover:-translate-y-0.5
                  hover:shadow-sm
                  dark:border-white
                  dark:bg-transparent
                  dark:text-white
                  dark:hover:bg-white/10
                "
              >
                Descargar CV
              </a>

              <a
                href={profile.cvUrlEn}
                download
                lang="en"
                title="Download CV (English)"
                aria-label="Download CV in English"
                className="
                  rounded-xl
                  border border-neutral-300
                  bg-white
                  px-4 py-3
                  text-sm font-medium
                  text-neutral-700
                  transition-all
                  duration-200
                  hover:border-neutral-400
                  hover:bg-neutral-50
                  hover:-translate-y-0.5
                  hover:shadow-sm
                  dark:border-white/15
                  dark:bg-transparent
                  dark:text-neutral-200
                  dark:hover:border-white/30
                  dark:hover:bg-white/5
                "
              >
                CV (EN)
              </a>

              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                className="
                  rounded-xl
                  border border-neutral-300
                  bg-white
                  px-5 py-3
                  text-sm font-medium
                  text-neutral-700
                  transition-all
                  duration-200
                  hover:border-neutral-400
                  hover:bg-neutral-50
                  hover:-translate-y-0.5
                  hover:shadow-sm
                  dark:border-white/15
                  dark:bg-transparent
                  dark:text-neutral-200
                  dark:hover:border-white/30
                  dark:hover:bg-white/5
                "
              >
                GitHub
              </a>

              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="
                  rounded-xl
                  border border-neutral-300
                  bg-white
                  px-5 py-3
                  text-sm font-medium
                  text-neutral-700
                  transition-all
                  duration-200
                  hover:border-neutral-400
                  hover:bg-neutral-50
                  hover:-translate-y-0.5
                  hover:shadow-sm
                  dark:border-white/15
                  dark:bg-transparent
                  dark:text-neutral-200
                  dark:hover:border-white/30
                  dark:hover:bg-white/5
                "
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* ===== Columna derecha: imagen ===== */}
          <div className="flex justify-center lg:justify-end">
            <img
              src="/images/fotocarnet-640.webp"
              srcSet="/images/fotocarnet-320.webp 320w, /images/fotocarnet-640.webp 640w"
              sizes="(min-width: 640px) 288px, 256px"
              width={640}
              height={640}
              alt={`Foto de ${profile.name}`}
              className="
                w-64 h-64
                sm:w-72 sm:h-72
                rounded-3xl
                object-cover
                border border-neutral-200
                shadow-sm
                dark:border-white/10
              "
              fetchPriority="high"
            />
          </div>

        </div>
      </Container>
    </section>
  );
}
