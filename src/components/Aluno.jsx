import { useState } from 'react';

// Questão 4 - Componente de aluno com props
// Recebe os dados de cada aluno via props, para poder ser reaproveitado
// com estudantes diferentes (em vez de ter dados fixos no componente).
function Aluno({ nome, matricula, curso, email }) {
  // Questão 8 - useState para contador de acessos
  // Guarda quantas vezes este aluno específico já foi consultado na tela.
  const [contadorAcessos, setContadorAcessos] = useState(0);

  // Questão 7 - Evento de seleção do aluno
  // Alterna o estado de "selecionado" e registra mais uma consulta ao aluno.
  const [selecionado, setSelecionado] = useState(false);

  function handleSelecionarAluno() {
    setSelecionado((atual) => !atual);
    setContadorAcessos((atual) => atual + 1);
  }

  return (
    <article className={`aluno${selecionado ? ' aluno--selecionado' : ''}`}>
      <div className="aluno__canhoto">
        <span className="aluno__canhoto-legenda">Matrícula</span>
        <span className="aluno__matricula">{matricula}</span>
      </div>

      <div className="aluno__corpo">
        <h3 className="aluno__nome">{nome}</h3>
        <p className="aluno__linha">
          <span className="aluno__rotulo">Curso</span> {curso}
        </p>
        <p className="aluno__linha">
          <span className="aluno__rotulo">E-mail</span> {email}
        </p>

        <div className="aluno__rodape">
          <button
            type="button"
            className={`botao botao--selecionar${selecionado ? ' botao--ativo' : ''}`}
            onClick={handleSelecionarAluno}
          >
            {selecionado ? '✓ Selecionado' : 'Selecionar aluno'}
          </button>
          <span className="aluno__contador">
            Consultado {contadorAcessos}{' '}
            {contadorAcessos === 1 ? 'vez' : 'vezes'}
          </span>
        </div>
      </div>
    </article>
  );
}

export default Aluno;
