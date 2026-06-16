import type { CalendarEvent } from '../../types/market';

export function EarningsCard({ events }: { events: CalendarEvent[] }) {
  const event = events.find((item) => item.type === 'earnings');
  return (
    <section className="panel">
      <h2>Earnings</h2>
      <p>{event ? `${event.date} - ${event.note}` : 'No upcoming earnings in the mock calendar.'}</p>
      <small>Last EPS surprise: +3.2% simulated</small>
    </section>
  );
}
