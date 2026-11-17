export type Project = {
  name: string;
  description: string;
  stack: string[];
  demoUrl?: string;
  codeUrl?: string;
  note?: string;
};

export const featuredProjects: Project[] = [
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

export const otherProjects: Project[] = [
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

export type SkillGroup = {
  label: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  { label: "Frontend", skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { label: "Backend", skills: ["Node.js", "NestJS", "Java", "Spring Boot"] },
  { label: "Dados", skills: ["PostgreSQL", "Prisma", "MySQL"] },
  { label: "Infra", skills: ["Docker", "Terraform", "GitHub Actions", "Vercel"] },
];
