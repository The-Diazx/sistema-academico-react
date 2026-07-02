// Questão 3 - Componente de cabeçalho
// Representa o topo do sistema, identificando qual aplicação está sendo acessada.
function Cabecalho() {
  return (
    <header className="cabecalho">
      <div className="cabecalho__conteudo">
        <div className="cabecalho__selo" aria-hidden="true">SA</div>
        <div>
          <p className="cabecalho__legenda">Instituição de Ensino</p>
          <h1 className="cabecalho__titulo">Sistema Acadêmico</h1>
          <p className="cabecalho__subtitulo">Gestão de alunos, cursos e matrículas</p>
        </div>
      </div>
    </header>
  );
}

export default Cabecalho;
