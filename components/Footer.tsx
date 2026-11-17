import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa6";

export function Footer() {
  return (
    <footer id="contato" className="border-t border-white/5">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-zinc-50 sm:text-4xl">
          Vamos conversar?
        </h2>
        <p className="max-w-md text-zinc-400">
          Aberto a oportunidades como desenvolvedor full-stack, estágio ou
          projetos freelance.
        </p>
        <a
          href="mailto:viniciusfelipe37660@gmail.com"
          className="rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-zinc-950 transition-transform hover:scale-105"
        >
          Enviar e-mail
        </a>
        <div className="flex items-center gap-5 pt-2">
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
        <p className="pt-10 font-mono text-xs text-zinc-600">
          © 2026 Vinicius Felipe
        </p>
      </div>
    </footer>
  );
}
