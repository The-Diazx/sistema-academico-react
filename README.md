# Sistema Acadêmico React

Projeto React (Vite) desenvolvido como atividade da disciplina, sob orientação
do coordenador Sanval Hebert. Simula uma tela inicial de gestão acadêmica com
lista de alunos, lista de cursos e um formulário de cadastro.

## Como executar

```bash
npm install
npm run dev
```

Depois abra o endereço mostrado no terminal (por padrão `http://localhost:5173`).

## Onde cada questão foi resolvida

| Questão | O que pede | Onde está |
|---|---|---|
| 1 | Criar projeto React com Vite chamado `sistema-academico-react` | Este projeto, gerado com `npm create vite@latest` |
| 2 | Pasta `src/components` com os 5 arquivos | `src/components/*.jsx` |
| 3 | Componente de cabeçalho | `src/components/Cabecalho.jsx` |
| 4 | Componente de aluno com props | `src/components/Aluno.jsx` |
| 5 | Reutilizar `Aluno` pelo menos 3 vezes em `App.jsx` | `src/App.jsx` — o `array.map()` da Questão 10 gera 4 instâncias de `<Aluno />` |
| 6 | Componente de curso com props | `src/components/Curso.jsx` |
| 7 | Botão para selecionar o aluno | Botão "Selecionar aluno" em `src/components/Aluno.jsx` |
| 8 | `useState` para contador de acessos | Estado `contadorAcessos` em `src/components/Aluno.jsx` |
| 9 | Formulário de cadastro de aluno | `src/components/FormularioAluno.jsx` |
| 10 | Array de alunos + `map()` em `App.jsx` | Array `alunosIniciais` e `alunos.map()` em `src/App.jsx` |

### Sobre a Questão 5 x Questão 10

A Questão 5 pede para usar `<Aluno />` pelo menos três vezes, e a Questão 10
pede para trocar a repetição manual por um array percorrido com `map()`. Como
é o mesmo `App.jsx` evoluindo, o projeto entrega a versão final já com
`map()`: o array tem 4 alunos, então o componente `Aluno` continua sendo
renderizado 4 vezes — só que de forma dinâmica, sem repetir o JSX manualmente
(que é exatamente o problema descrito no contexto da Questão 10).

## Estrutura de pastas

```
src/
├── App.jsx
├── App.css
├── index.css
├── main.jsx
└── components/
    ├── Cabecalho.jsx
    ├── Aluno.jsx
    ├── Curso.jsx
    ├── FormularioAluno.jsx
    └── Rodape.jsx
```
