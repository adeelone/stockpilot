import type { NewsItem } from '../../types/market';

export function NewsRail({ news }: { news: NewsItem[] }) {
  return (
    <section className="panel">
      <h2>News</h2>
      <div className="news-list">
        {news.map((item) => (
          <a key={item.id} href={item.url} className="news-item">
            <span>{item.source}</span>
            <strong>{item.title}</strong>
            <p>{item.summary}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
