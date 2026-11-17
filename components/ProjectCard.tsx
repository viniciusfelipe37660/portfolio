"use client";

import { motion } from "framer-motion";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import type { Project } from "@/lib/data";

export function FeaturedCard({ project }: { project: Project }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group relative flex flex-col gap-4 rounded-2xl border border-white/10 bg-gradient-to-b from-zinc-900/80 to-zinc-900/30 p-6 hover:border-amber-400/40"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl bg-amber-400/0 transition-colors group-hover:bg-amber-400/[0.03]"
      />
      <div>
        <h3 className="text-lg font-semibold text-zinc-50">{project.name}</h3>
        {project.note && (
          <p className="mt-1 font-mono text-xs text-zinc-500">{project.note}</p>
        )}
      </div>
      <p className="flex-1 text-sm leading-relaxed text-zinc-400">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-full bg-white/5 px-2.5 py-1 font-mono text-xs text-zinc-300"
          >
            {tech}
          </span>
        ))}
      </div>
      <div className="flex gap-5 border-t border-white/10 pt-4">
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-400 transition-colors hover:text-amber-300"
          >
            Ver demo <FiArrowUpRight />
          </a>
        )}
        {project.codeUrl && (
          <a
            href={project.codeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 transition-colors hover:text-zinc-100"
          >
            <FiGithub /> Código
          </a>
        )}
      </div>
    </motion.div>
  );
}

export function OtherCard({ project }: { project: Project }) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col gap-2 rounded-xl border border-white/5 bg-white/[0.02] p-4 hover:border-white/10"
    >
      <h4 className="text-sm font-semibold text-zinc-100">{project.name}</h4>
      <p className="flex-1 text-xs leading-relaxed text-zinc-500">
        {project.description}
      </p>
      {project.codeUrl && (
        <a
          href={project.codeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-400 transition-colors hover:text-amber-300"
        >
          <FiGithub /> Código
        </a>
      )}
    </motion.div>
  );
}
