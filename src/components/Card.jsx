import React from "react";
function Card({ titulo, imagem, descricao, classe }) {
  return (
    <div className="card">
      <img src={imagem} alt={titulo} />
      <div className="card-body">
        <h3>{titulo}</h3>
        <p>{descricao}</p>
        <span className="classe">{classe}</span>
        <a
          href="https://www.leagueoflegends.com/pt-br/champions/"
          class="botao"
        >
          Saiba mais
        </a>
      </div>
    </div>
  );
}

export default Card;
