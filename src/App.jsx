import { useState } from 'react';
import Cabecalho from './components/Cabecalho';
import Aluno from './components/Aluno';
import Curso from './components/Curso';
import FormularioAluno from './components/FormularioAluno';
import Rodape from './components/Rodape';
import './App.css';

// Questão 10 - Lista dinâmica com map()
// Em vez de escrever <Aluno ... /> repetidamente no JSX, os alunos ficam
// guardados num array de estado (para o cadastro do formulário conseguir
// adicionar novos alunos) e são percorridos com map().
const alunosIniciais = [
  {
    id: 1,
    nome: 'Maria Oliveira',
    matricula: '2026001',
    curso: 'Análise e Desenvolvimento de Sistemas',
    email: 'maria.oliveira@email.com',
  },
  {
    id: 2,
    nome: 'João Pereira',
    matricula: '2026002',
    curso: 'Ciência da Computação',
    email: 'joao.pereira@email.com',
  },
  {
    id: 3,
    nome: 'Ana Souza',
    matricula: '2026003',
    curso: 'Sistemas de Informação',
    email: 'ana.souza@email.com',
  },
  {
    id: 4,
    nome: 'Carlos Santos',
    matricula: '2026004',
    curso: 'Engenharia de Software',
    email: 'carlos.santos@email.com',
  },
];

const cursos = [
  {
    id: 1,
    nome: 'Análise e Desenvolvimento de Sistemas',
    cargaHoraria: 2400,
    turno: 'Noturno',
    coordenador: 'Sanval Hebert',
  },
  {
    id: 2,
    nome: 'Ciência da Computação',
    cargaHoraria: 3200,
    turno: 'Integral',
    coordenador: 'Celso Barreto',
  },
  {
    id: 3,
    nome: 'Sistemas de Informação',
    cargaHoraria: 3000,
    turno: 'Matutino',
    coordenador: 'Sanval Hebert',
  },
];

function App() {
  const [alunos, setAlunos] = useState(alunosIniciais);

  // Recebe o aluno digitado no FormularioAluno (Questão 9) e acrescenta
  // ao array que alimenta o map() da lista abaixo.
  function handleCadastrarAluno(novoAluno) {
    setAlunos((atuais) => [
      ...atuais,
      { id: atuais.length + 1, ...novoAluno },
    ]);
  }

  return (
    <div className="pagina">
      <Cabecalho />

      <main className="conteudo">
        <section className="secao">
          <p className="secao__eyebrow">Alunos</p>
          <h2 className="secao__titulo">Alunos cadastrados</h2>
          <div className="grade grade--alunos">
            {/*
              Questão 5 - o componente Aluno é usado repetidas vezes aqui:
              como a lista vem de um array (Questão 10), o map() abaixo
              gera automaticamente uma instância de <Aluno /> para cada
              item — hoje 4 alunos, sempre 3 ou mais. É a mesma reutilização
              pedida na Questão 5, só que sem repetir o JSX manualmente,
              que é exatamente o problema que a Questão 10 evita.
            */}
            {alunos.map((aluno) => (
              <Aluno
                key={aluno.id}
                nome={aluno.nome}
                matricula={aluno.matricula}
                curso={aluno.curso}
                email={aluno.email}
              />
            ))}
          </div>
        </section>

        <section className="secao">
          <p className="secao__eyebrow">Cursos</p>
          <h2 className="secao__titulo">Cursos ofertados</h2>
          <div className="grade grade--cursos">
            {cursos.map((curso) => (
              <Curso
                key={curso.id}
                nome={curso.nome}
                cargaHoraria={curso.cargaHoraria}
                turno={curso.turno}
                coordenador={curso.coordenador}
              />
            ))}
          </div>
        </section>

        <section className="secao">
          <p className="secao__eyebrow">Cadastro</p>
          <h2 className="secao__titulo">Cadastrar novo aluno</h2>
          <FormularioAluno onCadastrar={handleCadastrarAluno} />
        </section>
      </main>

      <Rodape />
    </div>
  );
}

export default App;
