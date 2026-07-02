// Componente de rodapé do sistema, complementando o Cabecalho.jsx
// e fechando a lista de arquivos pedida na Questão 2.
function Rodape() {
  const anoAtual = new Date().getFullYear();

  return (
    <footer className="rodape">
      <p>© {anoAtual} Sistema Acadêmico — Elaborado para fins de estudo.</p>
    </footer>
  );
}

export default Rodape;
