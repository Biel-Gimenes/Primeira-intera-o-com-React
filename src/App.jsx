import { campeoes } from "./data/campeoes";
import Card from "./components/Card";
import "./App.css";

function App() {
  return (
    <div className="conteiner">
      <header>
        <h1>Campeoas do league of legens</h1>
        <p>
          Conheça os campeões mais icônicos do League of Legends, cada um com
          habilidades únicas e histórias fascinantes. Explore o universo de
          Runeterra e descubra os heróis que moldaram a história do jogo.
        </p>
      </header>
      <main className="galeria">
        {campeoes.map((campeao) => (
          <Card
            key={campeao.id}
            titulo={campeao.titulo}
            imagem={campeao.imagem}
            descricao={campeao.descricao}
            classe={campeao.classe}
          />
        ))}
      </main>
    </div>
  );
}

export default App;
