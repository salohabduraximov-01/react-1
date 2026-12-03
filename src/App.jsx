import GameCard from "./components/GameCard";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <h1 className="page-title">Sevimli o&apos;yinlarim</h1>
      <div className="cards-grid">
        <GameCard title="Minecraft" emoji="⛏️" rating="9.8 / 10" />
        <GameCard title="Counter-Strike 2" emoji="🎯" rating="9.2 / 10" />
        <GameCard title="GTA V" emoji="🚗" rating="9.6 / 10" />
      </div>
    </div>
  );
}

export default App;
