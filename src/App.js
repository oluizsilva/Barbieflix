import React from "react";
import Header from "./components/Header/Header";

function App() {
  return (
    <div>
      <Header />
      <main style={{ padding: "20px", textAlign: "center" }}>
        <h2>Bem-vindo ao BarbieFlix!</h2>
        <p>Seu catálogo de filmes da Barbie está a caminho 😉</p>
      </main>
    </div>
  );
}

export default App;
