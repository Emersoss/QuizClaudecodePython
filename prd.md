# PRD — Quiz Web: Claude Code & Python para Iniciantes

## 1. Visão Geral do Produto

**Nome do projeto:** QuizClaudePython  
**Tipo:** Aplicação web educacional (quiz interativo)  
**Objetivo:** Oferecer um quiz de perguntas Verdadeiro/Falso sobre conceitos básicos de Python e Claude Code, voltado para desenvolvedores iniciantes que querem testar e reforçar seus conhecimentos de forma rápida e divertida.

---

## 2. Contexto de Negócio

### Problema
Iniciantes em Python e em Claude Code frequentemente não têm uma forma rápida e interativa de validar o que aprenderam. Tutoriais e documentações são passivos — o quiz cria um ciclo ativo de aprendizado com feedback imediato.

### Público-alvo
- Pessoas aprendendo Python pela primeira vez
- Desenvolvedores curiosos sobre o Claude Code como ferramenta de produtividade
- Estudantes de cursos de tecnologia
- Participantes de workshops e bootcamps

### Proposta de valor
- Feedback explicativo após cada resposta (aprendizado, não só avaliação)
- Experiência gamificada leve: barra de progresso, timer e placar final
- Zero fricção de entrada: sem login, sem instalação, acessa pelo browser

### Métricas de sucesso
- Taxa de conclusão do quiz > 70%
- Tempo médio por sessão entre 3 e 6 minutos
- Placar médio acima de 6/10 (indicador de calibração adequada das perguntas)

---

## 3. Fluxo do Usuário

```
[Tela de Início]
   ↓ clique em "Iniciar Quiz"
[Pergunta 1 de 10]  →  [Verdadeiro] ou [Falso]
   ↓ ao responder
[Feedback da Pergunta]  →  ✅ Correto / ❌ Errado + explicação curta
   ↓ clique em "Próxima"
[Pergunta 2 de 10] ... [Pergunta 10 de 10]
   ↓
[Tela de Resultado Final]  →  Placar X/10 + mensagem motivacional + botão "Jogar Novamente"
```

---

## 4. Funcionalidades

### 4.1 Tela de Início
- Título do quiz e descrição breve
- Indicação dos temas: Python + Claude Code
- Botão "Iniciar Quiz"

### 4.2 Tela de Pergunta
- Número da pergunta atual (ex: "Pergunta 3 de 10")
- Barra de progresso visual (0% a 100%)
- Timer regressivo de 30 segundos por pergunta (exibido visualmente)
  - Se o tempo esgotar, a resposta é marcada como errada automaticamente e exibe o feedback
- Enunciado da pergunta em destaque
- Dois botões grandes: **Verdadeiro** e **Falso**
- Badge de categoria da pergunta (🐍 Python ou 🤖 Claude Code)

### 4.3 Feedback por Pergunta
- Destaque visual: verde (acerto) ou vermelho (erro)
- Ícone de resultado (✅ ou ❌)
- Texto explicativo curto (1–3 linhas) sobre a resposta correta
- Botão "Próxima Pergunta"

### 4.4 Tela de Resultado Final
- Placar numérico: X / 10
- Barra de resultado visual
- Mensagem motivacional baseada no desempenho:
  - 0–4: "Continue praticando! Você está no caminho certo. 💪"
  - 5–7: "Bom trabalho! Você já domina o básico. 🎯"
  - 8–10: "Excelente! Você é um(a) expert iniciante! 🚀"
- Resumo: quantas perguntas de Python e Claude Code o usuário acertou
- Botão "Jogar Novamente" (reinicia com nova ordem aleatória)

---

## 5. Banco de Perguntas

As 10 perguntas são selecionadas aleatoriamente do banco abaixo, mantendo a proporção de 5 Python + 5 Claude Code por sessão.

### 5.1 Perguntas — Python (pool de 10)

| # | Enunciado | Resposta | Explicação |
|---|-----------|----------|------------|
| P1 | Python é uma linguagem de programação interpretada. | Verdadeiro | Python executa o código linha a linha em tempo real, sem necessidade de compilação prévia. |
| P2 | Em Python, a indentação (recuo) é obrigatória e faz parte da sintaxe. | Verdadeiro | Diferente de outras linguagens que usam chaves `{}`, Python usa indentação para definir blocos de código. |
| P3 | Python é case-sensitive: `Nome` e `nome` são variáveis diferentes. | Verdadeiro | Python diferencia letras maiúsculas e minúsculas em nomes de variáveis, funções e classes. |
| P4 | Em Python, é obrigatório declarar o tipo de uma variável antes de usá-la. | Falso | Python usa tipagem dinâmica — o tipo é inferido automaticamente no momento da atribuição. |
| P5 | A função `print()` é usada para exibir texto no console. | Verdadeiro | `print()` é uma das funções mais básicas do Python, usada para saída de dados no terminal. |
| P6 | Listas em Python são imutáveis (não podem ser alteradas após criadas). | Falso | Listas são mutáveis — você pode adicionar, remover ou alterar elementos. São as tuplas que são imutáveis. |
| P7 | O operador `==` em Python verifica se dois valores são iguais. | Verdadeiro | `==` compara valores. Já `=` é usado para atribuição de variáveis. |
| P8 | Python pode ser usado apenas para desenvolvimento web. | Falso | Python é multiparadigma e multiuso: ciência de dados, automação, IA, scripts, web, desktop e muito mais. |
| P9 | A função `len()` retorna o número de elementos de uma lista ou string. | Verdadeiro | `len([1, 2, 3])` retorna `3`; `len("oi")` retorna `2`. |
| P10 | Comentários em Python começam com o símbolo `#`. | Verdadeiro | Tudo após `#` na mesma linha é ignorado pelo interpretador Python. |

### 5.2 Perguntas — Claude Code (pool de 10)

| # | Enunciado | Resposta | Explicação |
|---|-----------|----------|------------|
| C1 | Claude Code é uma ferramenta de IA que ajuda desenvolvedores diretamente no terminal. | Verdadeiro | Claude Code é um CLI (Command Line Interface) da Anthropic que integra o modelo Claude ao fluxo de trabalho do desenvolvedor. |
| C2 | Claude Code pode ler e editar arquivos do seu projeto automaticamente. | Verdadeiro | Com permissão do usuário, o Claude Code acessa, lê e modifica arquivos do projeto para completar tarefas. |
| C3 | Para instalar o Claude Code, é necessário ter o Node.js instalado. | Verdadeiro | O Claude Code é instalado via `npm` (`npm install -g @anthropic-ai/claude-code`), o que requer Node.js. |
| C4 | Claude Code funciona apenas em projetos JavaScript e TypeScript. | Falso | Claude Code entende e trabalha com qualquer linguagem: Python, Go, Java, Rust, C++, entre outras. |
| C5 | O comando `/help` no Claude Code exibe a lista de comandos disponíveis. | Verdadeiro | `/help` é um comando padrão que lista todos os comandos disponíveis e suas descrições. |
| C6 | Claude Code consegue executar comandos no terminal quando solicitado. | Verdadeiro | Claude Code pode rodar comandos como `npm install`, `git commit`, `python script.py` diretamente no terminal. |
| C7 | O arquivo `CLAUDE.md` pode ser usado para dar instruções permanentes ao Claude Code. | Verdadeiro | O `CLAUDE.md` funciona como um "manual de instruções" do projeto — o Claude Code o lê automaticamente ao iniciar. |
| C8 | Claude Code não consegue entender projetos grandes com muitos arquivos. | Falso | Claude Code é otimizado para navegar em codebases grandes, usando busca e leitura seletiva de arquivos. |
| C9 | É possível usar o Claude Code completamente offline, sem internet. | Falso | O Claude Code requer conexão com a internet para se comunicar com a API da Anthropic. |
| C10 | Claude Code pode criar commits no Git automaticamente quando o usuário solicitar. | Verdadeiro | Claude Code pode executar `git add`, `git commit` e outros comandos Git como parte de um fluxo de trabalho automatizado. |

---

## 6. Stack Técnica

| Camada | Tecnologia |
|--------|-----------|
| Framework | Next.js 14 (App Router) |
| Linguagem | TypeScript |
| Estilização | Tailwind CSS |
| Animações | Tailwind transitions + CSS nativo |
| Estado | React `useState` / `useReducer` (sem libs externas) |
| Dados | Arquivo estático `questions.ts` (sem banco de dados) |
| Deploy | Vercel (recomendado) ou GitHub Pages via `next export` |
| Testes | Nenhum requerido no MVP |

---

## 7. Arquitetura de Componentes

```
app/
├── page.tsx                  # Tela de Início
├── quiz/
│   └── page.tsx              # Orquestra o fluxo do quiz
├── layout.tsx                # Layout global com fonte e metadata
└── globals.css               # Estilos globais Tailwind

components/
├── StartScreen.tsx           # Tela inicial com botão de início
├── QuizCard.tsx              # Container de pergunta atual
├── ProgressBar.tsx           # Barra de progresso (1..10)
├── Timer.tsx                 # Timer regressivo de 30s
├── AnswerButtons.tsx         # Botões Verdadeiro / Falso
├── FeedbackPanel.tsx         # Painel de feedback pós-resposta
└── ResultScreen.tsx          # Tela de resultado final

data/
└── questions.ts              # Banco de perguntas (tipado com TypeScript)

types/
└── quiz.ts                   # Interfaces: Question, Category, QuizState
```

---

## 8. Tipos TypeScript Esperados

```typescript
// types/quiz.ts
export type Category = 'python' | 'claude-code';

export interface Question {
  id: string;
  category: Category;
  statement: string;
  answer: boolean;        // true = Verdadeiro, false = Falso
  explanation: string;
}

export interface QuizState {
  questions: Question[];
  currentIndex: number;
  score: number;
  answers: (boolean | null)[];
  phase: 'start' | 'question' | 'feedback' | 'result';
  selectedAnswer: boolean | null;
  timeExpired: boolean;
}
```

---

## 9. Lógica de Negócio

### Seleção de perguntas
- Ao iniciar o quiz, selecionar aleatoriamente 5 perguntas do pool Python e 5 do pool Claude Code
- Embaralhar as 10 perguntas resultantes antes de exibir

### Timer
- Cada pergunta tem 30 segundos
- O timer é reiniciado a cada nova pergunta
- Se o tempo esgotar: marcar como errada, exibir feedback, aguardar o usuário clicar "Próxima"

### Pontuação
- +1 ponto por resposta correta
- 0 pontos por resposta errada ou tempo esgotado
- Placar final: total de acertos de 0 a 10

### "Jogar Novamente"
- Reinicia o estado completo do quiz
- Realiza nova seleção e embaralhamento aleatório das perguntas

---

## 10. Design e UX

### Identidade Visual
- **Cor primária:** Azul (#3B82F6) — associado ao Python e tecnologia
- **Cor secundária:** Laranja/Âmbar (#F59E0B) — destaque e energia
- **Acerto:** Verde (#22C55E)
- **Erro:** Vermelho (#EF4444)
- **Fundo:** Cinza escuro (#0F172A) ou branco dependendo do tema
- **Tipografia:** Fonte `Inter` (Google Fonts)

### Responsividade
- Layout mobile-first
- Funcional em telas de 320px a 1440px
- Botões grandes e tocáveis (min 48px de altura) para mobile

### Acessibilidade
- Contraste de cores adequado (WCAG AA)
- Navegação por teclado nos botões
- Textos alternativos e labels semânticos

---

## 11. Restrições e Decisões de Design

- **Sem backend:** todos os dados são estáticos, sem API externa
- **Sem autenticação:** experiência anônima, sem login
- **Sem persistência:** ao fechar o browser, o progresso é perdido (MVP)
- **Sem internacionalização:** idioma fixo em Português (Brasil)
- **Sem analytics no MVP:** pode ser adicionado via Vercel Analytics em v2

---

## 12. Critérios de Aceite (MVP)

- [ ] Tela de início com título e botão funcional
- [ ] 10 perguntas V/F exibidas em sequência (5 Python + 5 Claude Code, ordem aleatória)
- [ ] Timer de 30s por pergunta com indicação visual
- [ ] Barra de progresso atualizada a cada pergunta
- [ ] Feedback com explicação após cada resposta (acerto/erro/timeout)
- [ ] Tela de resultado com placar X/10 e mensagem motivacional
- [ ] Botão "Jogar Novamente" que reinicia com novo embaralhamento
- [ ] Layout responsivo (mobile + desktop)
- [ ] Build sem erros TypeScript e sem warnings de lint

---

## 13. Futuras Melhorias (fora do escopo do MVP)

- Modo escuro / claro com toggle
- Mais categorias: Git, VS Code, Terminal
- Compartilhamento de resultado nas redes sociais
- Placar histórico salvo no `localStorage`
- Modo "revisão" para rever erros após o quiz
- Internacionalização (EN / PT-BR)
- Perguntas geradas dinamicamente via Claude API
