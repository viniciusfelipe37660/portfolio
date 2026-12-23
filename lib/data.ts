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
    name: "Uptime Monitor",
    description:
      "Monitora sites e avisa no Discord quando um cai. Confirma a queda antes de avisar, registra incidentes e tem página pública de status.",
    stack: ["NestJS", "Next.js", "PostgreSQL", "Prisma", "Docker", "Terraform"],
    demoUrl: "https://uptime-monitor-frontend-two.vercel.app/status/meus-sites-vinicius",
    codeUrl: "https://github.com/viniciusfelipe37660/uptime-monitor-backend",
  },
  {
    name: "QR Check-in",
    description:
      "Inscrição e check-in de eventos com QR code assinado no servidor. A câmera do celular confirma a entrada, e o banco garante que cada ingresso vale uma vez só.",
    stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma"],
    demoUrl: "https://qrcode-tan-ten.vercel.app",
    codeUrl: "https://github.com/viniciusfelipe37660/qrcode",
  },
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
];

export const otherProjects: Project[] = [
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
