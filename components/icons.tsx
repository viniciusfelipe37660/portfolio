import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiNestjs,
  SiPostgresql,
  SiPrisma,
  SiMysql,
  SiDocker,
  SiTerraform,
  SiGithubactions,
  SiVercel,
  SiSpring,
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import type { IconType } from "react-icons";

export const skillIcons: Record<string, IconType> = {
  React: SiReact,
  "Next.js": SiNextdotjs,
  TypeScript: SiTypescript,
  "Tailwind CSS": SiTailwindcss,
  "Node.js": SiNodedotjs,
  NestJS: SiNestjs,
  Java: FaJava,
  "Spring Boot": SiSpring,
  PostgreSQL: SiPostgresql,
  Prisma: SiPrisma,
  MySQL: SiMysql,
  Docker: SiDocker,
  Terraform: SiTerraform,
  "GitHub Actions": SiGithubactions,
  Vercel: SiVercel,
};
