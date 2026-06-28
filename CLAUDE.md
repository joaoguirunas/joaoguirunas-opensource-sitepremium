# Site Premium Template — Contexto para o Claude Code

## Proposito

Este repositorio e um template para criar sites premium em portugues usando Claude Code.
O stack ja esta configurado. Voce (Claude) deve ler este arquivo, entender o contexto e
construir o site descrito pelo usuario usando os recursos abaixo.

## Stack configurado

- **Next.js 14** — App Router, TypeScript, React 18
- **Tailwind CSS 3** — utilitarios de estilo, sem CSS customizado desnecessario
- **Framer Motion 11** — animacoes de secao, transicoes e scroll triggers

## Skill UI/UX Pro Max

Ao gerar qualquer layout ou componente, aplique estas diretrizes de design:

### Hierarquia tipografica
- Heading principal (H1): `text-5xl` a `text-7xl`, font-bold, leading-tight
- Subheadings (H2): `text-3xl` a `text-4xl`, font-semibold
- Body: `text-base` a `text-lg`, line-height confortavel (`leading-relaxed`)
- Labels/captions: `text-sm`, tracking-wide, uppercase para categorias
- Nunca use tamanhos identicos para hierarquias diferentes

### Espacamento
- Sections: `py-24` a `py-32` minimo — espacamento generoso entre secoes
- Container: `max-w-6xl mx-auto px-6`
- Entre elementos relacionados: `gap-4` a `gap-8`
- Entre grupos distintos: `gap-12` a `gap-16`

### Contraste e cores
- Background padrao: preto (`#0a0a0a`) ou cinza muito escuro (`zinc-950`)
- Texto principal: branco ou `zinc-50`
- Texto secundario: `zinc-400`
- Accent/CTA: cor vibrante definida pelo usuario (ex: indigo, verde, roxo)
- Nunca use cinza medio como cor de fundo — muito flat

### Motion com Framer Motion
Aplique animacoes em todas as secoes principais:

```tsx
// Fade-in de secao ao entrar no viewport
import { motion } from 'framer-motion'

const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: 'easeOut' },
}

// Stagger children (para listas de features, cards)
const staggerContainer = {
  animate: { transition: { staggerChildren: 0.1 } },
}
```

- Hero: fade-in do heading + fade-in atrasado do CTA
- Secoes de features/cards: stagger children (cada card aparece com delay)
- Scroll-triggered: use `whileInView` com `viewport={{ once: true }}`
- Transicoes de pagina: evite — mantenha simples e rapido

### Componentes de produto real
- Evite placeholders genericos (lorem ipsum, boxes cinzas)
- Use copy real desde o inicio — peca ao usuario se necessario
- Cards devem ter icone ou visual + titulo + descricao concisa
- CTAs: texto de acao claro ("Comece agora", "Ver planos", "Falar com especialista")
- Depoimentos: nome + cargo + empresa + texto curto (2-3 linhas max)

## 21st.dev — Componentes de alta qualidade

Use o 21st.dev para buscar componentes React prontos de alta qualidade.

### Inicializar o MCP
```bash
npx @21st-dev/magic@latest init --api-key <SUA_API_KEY>
```

### Como usar
- Busque componentes para: hero sections, pricing tables, feature grids, testimonials, navbars
- Adapte cores, fontes e textos ao contexto do projeto
- Priorize componentes com animacoes ja incluidas
- Nao use componentes com dependencias pesadas desnecessarias

## Padrao de codigo

- **TypeScript** em todos os arquivos — sem `any`
- **Componentes** em `src/components/` (um arquivo por componente)
- **Paginas** em `src/app/` (App Router)
- **Sem comentarios** desnecessarios — o codigo deve ser auto-explicativo
- **Sem estados globais complexos** — mantenha simples para sites institucionais
- **Imagens**: use `next/image` sempre
- **Links internos**: use `next/link`

## Deploy

```bash
npx vercel --prod
```

Na primeira execucao: a CLI pede login e cria o projeto automaticamente.
Sem configuracao de servidor — a Vercel gerencia hospedagem, HTTPS e CDN.
