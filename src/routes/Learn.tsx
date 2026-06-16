export function LearnRoute() {
  const lessons = [
    ['Market vs limit', 'Market orders seek immediate execution; limit orders set a maximum buy or minimum sell price.'],
    ['Reading a chart', 'Candles show open, high, low, close, and volume for each interval.'],
    ['Watchlists and alerts', 'Track symbols first, then use alerts to notice price moves without staring at charts.'],
    ['Risk basics', 'Position size, drawdown, and volatility matter more than one trade outcome.']
  ];

  return (
    <div className="stack">
      <header className="page-header">
        <h1>Learn</h1>
        <p>Short paper-trading lessons for day one.</p>
      </header>
      <div className="cards-grid">
        {lessons.map(([title, body]) => (
          <section key={title} className="panel">
            <h2>{title}</h2>
            <p>{body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
