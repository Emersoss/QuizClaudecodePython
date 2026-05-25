import { Question } from '@/types/quiz';

export const pythonQuestions: Question[] = [
  {
    id: 'P1',
    category: 'python',
    statement: 'Python é uma linguagem de programação interpretada.',
    answer: true,
    explanation:
      'Python executa o código linha a linha em tempo real, sem necessidade de compilação prévia.',
  },
  {
    id: 'P2',
    category: 'python',
    statement: 'Em Python, a indentação (recuo) é obrigatória e faz parte da sintaxe.',
    answer: true,
    explanation:
      'Diferente de outras linguagens que usam chaves {}, Python usa indentação para definir blocos de código.',
  },
  {
    id: 'P3',
    category: 'python',
    statement: 'Python é case-sensitive: `Nome` e `nome` são variáveis diferentes.',
    answer: true,
    explanation:
      'Python diferencia letras maiúsculas e minúsculas em nomes de variáveis, funções e classes.',
  },
  {
    id: 'P4',
    category: 'python',
    statement: 'Em Python, é obrigatório declarar o tipo de uma variável antes de usá-la.',
    answer: false,
    explanation:
      'Python usa tipagem dinâmica — o tipo é inferido automaticamente no momento da atribuição.',
  },
  {
    id: 'P5',
    category: 'python',
    statement: 'A função `print()` é usada para exibir texto no console.',
    answer: true,
    explanation:
      '`print()` é uma das funções mais básicas do Python, usada para saída de dados no terminal.',
  },
  {
    id: 'P6',
    category: 'python',
    statement: 'Listas em Python são imutáveis (não podem ser alteradas após criadas).',
    answer: false,
    explanation:
      'Listas são mutáveis — você pode adicionar, remover ou alterar elementos. São as tuplas que são imutáveis.',
  },
  {
    id: 'P7',
    category: 'python',
    statement: 'O operador `==` em Python verifica se dois valores são iguais.',
    answer: true,
    explanation: '`==` compara valores. Já `=` é usado para atribuição de variáveis.',
  },
  {
    id: 'P8',
    category: 'python',
    statement: 'Python pode ser usado apenas para desenvolvimento web.',
    answer: false,
    explanation:
      'Python é multiparadigma e multiuso: ciência de dados, automação, IA, scripts, web, desktop e muito mais.',
  },
  {
    id: 'P9',
    category: 'python',
    statement: 'A função `len()` retorna o número de elementos de uma lista ou string.',
    answer: true,
    explanation: '`len([1, 2, 3])` retorna `3`; `len("oi")` retorna `2`.',
  },
  {
    id: 'P10',
    category: 'python',
    statement: 'Comentários em Python começam com o símbolo `#`.',
    answer: true,
    explanation: 'Tudo após `#` na mesma linha é ignorado pelo interpretador Python.',
  },
];

export const claudeCodeQuestions: Question[] = [
  {
    id: 'C1',
    category: 'claude-code',
    statement:
      'Claude Code é uma ferramenta de IA que ajuda desenvolvedores diretamente no terminal.',
    answer: true,
    explanation:
      'Claude Code é um CLI (Command Line Interface) da Anthropic que integra o modelo Claude ao fluxo de trabalho do desenvolvedor.',
  },
  {
    id: 'C2',
    category: 'claude-code',
    statement: 'Claude Code pode ler e editar arquivos do seu projeto automaticamente.',
    answer: true,
    explanation:
      'Com permissão do usuário, o Claude Code acessa, lê e modifica arquivos do projeto para completar tarefas.',
  },
  {
    id: 'C3',
    category: 'claude-code',
    statement: 'Para instalar o Claude Code, é necessário ter o Node.js instalado.',
    answer: true,
    explanation:
      'O Claude Code é instalado via `npm` (`npm install -g @anthropic-ai/claude-code`), o que requer Node.js.',
  },
  {
    id: 'C4',
    category: 'claude-code',
    statement: 'Claude Code funciona apenas em projetos JavaScript e TypeScript.',
    answer: false,
    explanation:
      'Claude Code entende e trabalha com qualquer linguagem: Python, Go, Java, Rust, C++, entre outras.',
  },
  {
    id: 'C5',
    category: 'claude-code',
    statement: 'O comando `/help` no Claude Code exibe a lista de comandos disponíveis.',
    answer: true,
    explanation: '`/help` é um comando padrão que lista todos os comandos disponíveis e suas descrições.',
  },
  {
    id: 'C6',
    category: 'claude-code',
    statement: 'Claude Code consegue executar comandos no terminal quando solicitado.',
    answer: true,
    explanation:
      'Claude Code pode rodar comandos como `npm install`, `git commit`, `python script.py` diretamente no terminal.',
  },
  {
    id: 'C7',
    category: 'claude-code',
    statement:
      'O arquivo `CLAUDE.md` pode ser usado para dar instruções permanentes ao Claude Code.',
    answer: true,
    explanation:
      'O `CLAUDE.md` funciona como um "manual de instruções" do projeto — o Claude Code o lê automaticamente ao iniciar.',
  },
  {
    id: 'C8',
    category: 'claude-code',
    statement: 'Claude Code não consegue entender projetos grandes com muitos arquivos.',
    answer: false,
    explanation:
      'Claude Code é otimizado para navegar em codebases grandes, usando busca e leitura seletiva de arquivos.',
  },
  {
    id: 'C9',
    category: 'claude-code',
    statement: 'É possível usar o Claude Code completamente offline, sem internet.',
    answer: false,
    explanation:
      'O Claude Code requer conexão com a internet para se comunicar com a API da Anthropic.',
  },
  {
    id: 'C10',
    category: 'claude-code',
    statement: 'Claude Code pode criar commits no Git automaticamente quando o usuário solicitar.',
    answer: true,
    explanation:
      'Claude Code pode executar `git add`, `git commit` e outros comandos Git como parte de um fluxo de trabalho automatizado.',
  },
];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function selectQuestions(): Question[] {
  const python = shuffle(pythonQuestions).slice(0, 5);
  const claude = shuffle(claudeCodeQuestions).slice(0, 5);
  return shuffle([...python, ...claude]);
}
