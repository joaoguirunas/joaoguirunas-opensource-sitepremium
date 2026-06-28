export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-black text-white">
      <div className="max-w-2xl text-center space-y-8">
        <div className="space-y-4">
          <p className="text-sm font-mono text-indigo-400 tracking-widest uppercase">
            Site Premium Template
          </p>
          <h1 className="text-4xl font-bold leading-tight">
            Pronto. Descreva seu site no Claude Code.
          </h1>
          <p className="text-lg text-zinc-400">
            Este template ja vem com Next.js 14, Tailwind CSS, Framer Motion e a skill UI/UX Pro Max configurados.
            Cole o comando do README no Claude Code e ele constroi o site completo.
          </p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 text-left space-y-3">
          <p className="text-xs font-mono text-zinc-500 uppercase tracking-wider">Comando unico</p>
          <p className="text-sm font-mono text-zinc-300 leading-relaxed">
            Leia este repositorio como base e crie um site para [descreva o negocio em 1 frase].
            Tom: [profissional/moderno/minimalista]. Paleta: [dark com verde eletrico].
          </p>
        </div>

        <a
          href="https://github.com/joaoguirunas/joaoguirunas-opensource-sitepremium#readme"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg transition-colors"
        >
          Ver instrucoes no README
        </a>
      </div>
    </main>
  )
}
