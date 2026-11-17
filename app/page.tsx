import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { FeaturedCard, OtherCard } from "@/components/ProjectCard";
import { Skills } from "@/components/Skills";
import { Footer } from "@/components/Footer";
import { featuredProjects, otherProjects } from "@/lib/data";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <Nav />
      <Hero />

      <main className="mx-auto flex w-full max-w-5xl flex-col gap-28 px-6 py-20">
        <section id="projetos" className="flex flex-col gap-10">
          <Reveal>
            <h2 className="font-mono text-sm uppercase tracking-widest text-zinc-500">
              Projetos em destaque
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {featuredProjects.map((project, i) => (
              <Reveal key={project.name} delay={i * 0.08}>
                <FeaturedCard project={project} />
              </Reveal>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-10">
          <Reveal>
            <h2 className="font-mono text-sm uppercase tracking-widest text-zinc-500">
              Outros projetos
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherProjects.map((project, i) => (
              <Reveal key={project.name} delay={i * 0.05}>
                <OtherCard project={project} />
              </Reveal>
            ))}
          </div>
        </section>

        <section id="skills" className="flex flex-col gap-10">
          <Reveal>
            <h2 className="font-mono text-sm uppercase tracking-widest text-zinc-500">
              Skills
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Skills />
          </Reveal>
        </section>
      </main>

      <Footer />
    </div>
  );
}
