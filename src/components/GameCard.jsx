function GameCard({ title, emoji, rating }) {
  return (
    <div className="game-card">
      <div className="game-emoji">{emoji}</div>
      <h3 className="game-title">{title}</h3>
      <p className="game-rating">⭐ {rating}</p>
    </div>
  );
}

export default GameCard;
