# joaoguirunas-opensource-sitepremium

Template pronto para criar sites premium com Claude Code — Next.js 14, Tailwind CSS e Framer Motion ja configurados. Voce descreve o site, o Claude constroi.

## O que e este template

Um repositorio com o stack completo pre-configurado para que o Claude Code construa um site profissional a partir de uma descricao em linguagem natural. Sem configurar dependencias, sem ajustar arquivos de config — voce clona e ja descreve o site.

O stack inclui:
- **Next.js 14** com App Router e TypeScript
- **Tailwind CSS 3** para estilizacao
- **Framer Motion 11** para animacoes de secao
- **Skill UI/UX Pro Max** ja configurada no CLAUDE.md
- **21st.dev** via MCP para componentes de alta qualidade

## Pre-requisitos

- Node.js 18 ou superior
- Claude Code instalado: `npm install -g @anthropic-ai/claude-code`

## Como usar (3 passos)

**1. Clone o repositorio**
```bash
git clone https://github.com/joaoguirunas/joaoguirunas-opensource-sitepremium
cd joaoguirunas-opensource-sitepremium
```

**2. Abra o Claude Code na pasta**
```bash
claude
```

**3. Cole o comando unico abaixo e descreva seu site**

---

## O Unico Comando

Cole este prompt no Claude Code apos clonar:

```
Leia este repositorio como base e crie um site para [descreva o negocio em 1 frase].
Tom: [ex: profissional/moderno/minimalista]. Paleta: [ex: dark com verde eletrico].
Secoes obrigatorias: hero, servicos/beneficios, depoimentos, CTA final.
Use os componentes e a skill de design ja configurados neste repo.
Adicione animacoes Framer Motion nas secoes conforme o CLAUDE.md.
```

**Exemplos de descricao:**
- "consultoria juridica especializada em direito tributario"
- "academia de musculacao premium com personal trainer"
- "agencia de marketing digital para pequenas empresas"

---

## Stack

| Tecnologia | Versao | Funcao |
|---|---|---|
| Next.js | 14 | Framework React com App Router |
| Tailwind CSS | 3 | Estilizacao por utilitarios |
| Framer Motion | 11 | Animacoes e transicoes |
| 21st.dev (MCP) | latest | Componentes React de alta qualidade |
| Claude Code | latest | CLI para construir o site |
| Skill UI/UX Pro Max | - | Diretrizes de design moderno no CLAUDE.md |

## Deploy

Quando o site estiver pronto:

```bash
npx vercel --prod
```

A Vercel gerencia hospedagem, HTTPS e CDN automaticamente.

---

Criado por [@joaoguirunas](https://joaoguirunas.com)
