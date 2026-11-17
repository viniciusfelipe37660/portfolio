"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa6";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-24 pb-16 sm:pt-32">
      <div
        aria-hidden
        className="absolute inset-0 bg-grid pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute left-1/2 top-[-10%] h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-amber-400/20 blur-[120px] pointer-events-none"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto flex max-w-5xl flex-col gap-6 px-6"
      >
        <motion.p
          variants={item}
          className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/5 px-3 py-1 font-mono text-xs text-amber-300"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
          ~/vinicius-felipe — disponível para oportunidades
        </motion.p>

        <motion.h1
          variants={item}
          className="text-5xl font-bold tracking-tight text-zinc-50 sm:text-6xl"
        >
          Vinicius <span className="text-gradient">Felipe</span>
        </motion.h1>

        <motion.p variants={item} className="max-w-2xl text-lg text-zinc-400">
          Full-Stack Developer — React, Next.js, Node.js, NestJS · PostgreSQL,
          Docker, Terraform. Estudante de Análise e Desenvolvimento de Sistemas
          (Ifes) e desenvolvedor freelancer desde julho de 2025, construindo
          produtos reais de ponta a ponta: do código à infraestrutura.
        </motion.p>

        <motion.div variants={item} className="flex flex-wrap items-center gap-4 pt-2">
          <a
            href="#projetos"
            className="rounded-full bg-amber-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-transform hover:scale-105"
          >
            Ver projetos
          </a>
          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/in/viniciusfelipepereira/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-zinc-400 transition-colors hover:text-amber-300"
            >
              <FaLinkedin size={20} />
            </a>
            <a
              href="https://github.com/viniciusfelipe37660"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-zinc-400 transition-colors hover:text-amber-300"
            >
              <FaGithub size={20} />
            </a>
            <a
              href="mailto:viniciusfelipe37660@gmail.com"
              aria-label="E-mail"
              className="text-zinc-400 transition-colors hover:text-amber-300"
            >
              <FaEnvelope size={20} />
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
