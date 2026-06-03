# Python & Claude Code Quiz

Quiz interativo de Verdadeiro/Falso sobre conceitos de Python e Claude Code, voltado para iniciantes. 10 perguntas por sessão, timer por pergunta, feedback explicativo e placar final.

**[▶ Demo ao vivo](https://quizclaudecodepython.vercel.app)** <!-- substitua pela URL real do seu deploy -->

---

## Funcionalidades

- 10 perguntas aleatórias por sessão (5 Python + 5 Claude Code)
- Timer regressivo de 30 segundos por pergunta
- Feedback explicativo imediato após cada resposta
- Barra de progresso visual
- Placar final com breakdown por categoria
- Layout responsivo (mobile-first)
- Analytics opcional via Supabase (funciona sem configuração)

## Stack

| Camada | Tecnologia |
|--------|-----------|
| Framework | Next.js 14 (App Router) |
| Linguagem | TypeScript |
| Estilização | Tailwind CSS |
| Estado | React `useReducer` (sem libs externas) |
| Analytics | Supabase (opcional) |
| Deploy | Vercel |

## Rodando localmente

```bash
git clone https://github.com/Emersoss/QuizClaudecodePython.git
cd QuizClaudecodePython
npm install
npm run dev
```

Acesse `http://localhost:3000`.

Para habilitar o analytics via Supabase, copie `.env.example` para `.env.local` e preencha as variáveis. Sem elas, o app funciona normalmente.

## Arquitetura

```
app/
└── page.tsx              # Orquestrador — reducer + fluxo de fases

components/
├── StartScreen.tsx       # Tela de início
├── QuizCard.tsx          # Container de pergunta + feedback
├── ProgressBar.tsx       # Barra de progresso
├── Timer.tsx             # Countdown de 30s
├── AnswerButtons.tsx     # Botões Verdadeiro / Falso
├── FeedbackPanel.tsx     # Painel pós-resposta com explicação
└── ResultScreen.tsx      # Placar final

data/questions.ts         # 20 perguntas estáticas tipadas (pool de 10 Python + 10 Claude Code)
types/quiz.ts             # Interfaces: Question, QuizState, QuizAction
lib/supabase.ts           # Cliente opcional — não inicializa sem variáveis de ambiente
```

O estado do quiz é gerenciado por um único `useReducer` no `page.tsx`, com fases bem definidas: `start → question → feedback → result`. Não há dependência de libs de gerenciamento de estado externas.
