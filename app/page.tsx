type Project = {
  name: string;
  description: string;
  stack: string[];
  demoUrl?: string;
  codeUrl?: string;
  note?: string;
};

const featuredProjects: Project[] = [
  {
    name: "Job Hunt Copilot",
    description:
      "SaaS completo para organizar a busca por emprego: Kanban de candidaturas com IA (Claude) extraindo skills de vagas e sugerindo bullets de currículo sob medida. Backend desacoplado, deploy real em produção.",
    stack: [
      "Next.js",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "Clerk",
      "Claude AI",
      "Docker",
      "Terraform",
    ],
    demoUrl: "https://job-hunt-copilot-sand.vercel.app",
    codeUrl: "https://github.com/viniciusfelipe37660/job-hunt-copilot",
  },
  {
    name: "Traven",
    description:
      "SaaS de gestão para comércio de pequeno e médio porte — caixa, nota fiscal, estoque e contas. Em produção, atendendo clientes reais. Responsável pelo cadastro de produtos, dashboard de vendas e autenticação.",
    stack: ["Next.js", "React", "Node.js"],
    demoUrl: "https://traven.com.br",
    note: "Projeto em equipe · Net Sistemas",
  },
  {
    name: "Member Management System",
    description:
      "Desafio técnico para vaga de estágio full-stack: CRUD completo de membros com validação oficial de CPF, regra de idade mínima e tratamento de erros de negócio.",
    stack: ["Java 17", "Spring Boot", "React", "TypeScript", "Vite"],
    codeUrl: "https://github.com/viniciusfelipe37660/member-management",
  },
  {
    name: "Full-Stack Auth",
    description:
      "Sistema de autenticação orientado a produção: verificação de e-mail obrigatória, reset de senha, rate limiting persistido em banco e rotas protegidas — tudo containerizado.",
    stack: ["Next.js", "Prisma", "PostgreSQL", "Better Auth", "Docker"],
    codeUrl: "https://github.com/viniciusfelipe37660/user-registration",
  },
];

const otherProjects: Project[] = [
  {
    name: "FitPulse",
    description:
      "Landing page de personal trainer com calculadora de IMC funcional e recomendação personalizada.",
    stack: ["HTML", "CSS", "JavaScript"],
    codeUrl: "https://github.com/viniciusfelipe37660/fitpulse",
  },
  {
    name: "TaskFlow",
    description: "Landing page de produto SaaS de gestão de tarefas.",
    stack: ["HTML", "CSS", "JavaScript"],
    codeUrl: "https://github.com/viniciusfelipe37660/taskflwo",
  },
  {
    name: "Bella Cucina",
    description:
      "Landing page de restaurante com cardápio filtrável e SEO avançado (Structured Data).",
    stack: ["HTML", "CSS", "JavaScript"],
    codeUrl: "https://github.com/viniciusfelipe37660/bella-cucina",
  },
  {
    name: "BarberPro",
    description: "Landing page de barbearia com formulário de agendamento.",
    stack: ["HTML", "CSS", "JavaScript"],
    codeUrl: "https://github.com/viniciusfelipe37660/barberpro",
  },
  {
    name: "ImóvelPrime",
    description:
      "Site institucional de imobiliária com múltiplas interações JavaScript.",
    stack: ["HTML", "CSS", "JavaScript"],
    codeUrl: "https://github.com/viniciusfelipe37660/imovel-prime",
  },
];

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-sm font-medium text-amber-400 hover:text-amber-300 transition-colors"
    >
      {children}
    </a>
  );
}

function FeaturedCard({ project }: { project: Project }) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 flex flex-col gap-4 hover:border-amber-400/40 transition-colors">
      <div>
        <h3 className="text-lg font-semibold text-zinc-50">{project.name}</h3>
        {project.note && (
          <p className="text-xs font-mono text-zinc-500 mt-1">{project.note}</p>
        )}
      </div>
      <p className="text-sm text-zinc-400 leading-relaxed flex-1">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="text-xs font-mono px-2 py-1 rounded bg-zinc-800 text-zinc-300"
          >
            {tech}
          </span>
        ))}
      </div>
      <div className="flex gap-4 pt-2 border-t border-zinc-800">
        {project.demoUrl && <ExternalLink href={project.demoUrl}>Ver demo →</ExternalLink>}
        {project.codeUrl && <ExternalLink href={project.codeUrl}>Ver código →</ExternalLink>}
      </div>
    </div>
  );
}

function OtherCard({ project }: { project: Project }) {
  return (
    <div className="rounded-lg border border-zinc-800 bg-zinc-900/30 p-4 flex flex-col gap-2">
      <h4 className="text-sm font-semibold text-zinc-100">{project.name}</h4>
      <p className="text-xs text-zinc-500 leading-relaxed flex-1">
        {project.description}
      </p>
      {project.codeUrl && <ExternalLink href={project.codeUrl}>Ver código →</ExternalLink>}
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <main className="w-full max-w-5xl mx-auto px-6 py-20 flex flex-col gap-24">
        <header className="flex flex-col gap-6">
          <p className="font-mono text-sm text-amber-400">~/vinicius-felipe</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-50">
            Vinicius Felipe
          </h1>
          <p className="text-lg text-zinc-400 max-w-2xl">
            Full-Stack Developer — React, Next.js, Node.js, NestJS · PostgreSQL,
            Docker, Terraform. Estudante de Análise e Desenvolvimento de Sistemas
            (Ifes) e desenvolvedor freelancer desde julho de 2025, construindo
            produtos reais de ponta a ponta: do código à infraestrutura.
          </p>
          <div className="flex flex-wrap gap-5 pt-2">
            <ExternalLink href="https://www.linkedin.com/in/viniciusfelipepereira/">
              LinkedIn
            </ExternalLink>
            <ExternalLink href="https://github.com/viniciusfelipe37660">
              GitHub
            </ExternalLink>
            <ExternalLink href="mailto:viniciusfelipe37660@gmail.com">
              E-mail
            </ExternalLink>
          </div>
        </header>

        <section className="flex flex-col gap-8">
          <h2 className="font-mono text-sm text-zinc-500 uppercase tracking-widest">
            Projetos em destaque
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {featuredProjects.map((project) => (
              <FeaturedCard key={project.name} project={project} />
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-8">
          <h2 className="font-mono text-sm text-zinc-500 uppercase tracking-widest">
            Outros projetos
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherProjects.map((project) => (
              <OtherCard key={project.name} project={project} />
            ))}
          </div>
        </section>
      </main>

      <footer className="w-full max-w-5xl mx-auto px-6 py-10 text-sm text-zinc-600 font-mono">
        © 2026 Vinicius Felipe
      </footer>
    </div>
  );
}
