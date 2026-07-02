// Questão 6 - Componente de curso com props
// Recebe por props as informações resumidas de cada curso ofertado,
// permitindo reaproveitar o mesmo componente para vários cursos.
function Curso({ nome, cargaHoraria, turno, coordenador }) {
  return (
    <article className="curso">
      <span className={`curso__turno curso__turno--${turno.toLowerCase()}`}>
        {turno}
      </span>
      <h3 className="curso__nome">{nome}</h3>
      <p className="curso__linha">
        <span className="aluno__rotulo">Carga horária</span> {cargaHoraria}h
      </p>
      <p className="curso__linha">
        <span className="aluno__rotulo">Coordenação</span> {coordenador}
      </p>
    </article>
  );
}

export default Curso;
