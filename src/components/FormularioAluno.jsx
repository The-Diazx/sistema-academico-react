import { useState } from 'react';

// Questão 9 - Formulário de cadastro de aluno
// Formulário controlado (cada campo guardado com useState) para digitar
// os dados de um novo aluno. Ao enviar, avisa o App.jsx através da prop
// onCadastrar, que é quem sabe atualizar a lista de alunos.
function FormularioAluno({ onCadastrar }) {
  const [nome, setNome] = useState('');
  const [matricula, setMatricula] = useState('');
  const [curso, setCurso] = useState('');
  const [email, setEmail] = useState('');
  const [mensagem, setMensagem] = useState('');

  function limparCampos() {
    setNome('');
    setMatricula('');
    setCurso('');
    setEmail('');
  }

  function handleSubmit(evento) {
    evento.preventDefault();

    if (!nome || !matricula || !curso || !email) {
      setMensagem('Preencha todos os campos antes de cadastrar.');
      return;
    }

    if (onCadastrar) {
      onCadastrar({ nome, matricula, curso, email });
    }

    setMensagem(`Aluno "${nome}" cadastrado com sucesso!`);
    limparCampos();
  }

  return (
    <form className="formulario" onSubmit={handleSubmit}>
      <div className="formulario__campo">
        <label htmlFor="nome">Nome completo</label>
        <input
          id="nome"
          type="text"
          value={nome}
          onChange={(evento) => setNome(evento.target.value)}
          placeholder="Ex: Beatriz Andrade"
        />
      </div>

      <div className="formulario__campo">
        <label htmlFor="matricula">Matrícula</label>
        <input
          id="matricula"
          type="text"
          value={matricula}
          onChange={(evento) => setMatricula(evento.target.value)}
          placeholder="Ex: 2026005"
        />
      </div>

      <div className="formulario__campo">
        <label htmlFor="curso">Curso</label>
        <input
          id="curso"
          type="text"
          value={curso}
          onChange={(evento) => setCurso(evento.target.value)}
          placeholder="Ex: Análise e Desenvolvimento de Sistemas"
        />
      </div>

      <div className="formulario__campo">
        <label htmlFor="email">E-mail</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(evento) => setEmail(evento.target.value)}
          placeholder="Ex: beatriz.andrade@email.com"
        />
      </div>

      <div className="formulario__acoes">
        <button type="submit" className="botao botao--primario">
          Cadastrar aluno
        </button>
        {mensagem && <p className="formulario__mensagem">{mensagem}</p>}
      </div>
    </form>
  );
}

export default FormularioAluno;
