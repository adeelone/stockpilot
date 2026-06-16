import { useEffect, useState } from 'react';

export function ShortcutOverlay() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener('stockpilot:shortcuts', show);
    return () => window.removeEventListener('stockpilot:shortcuts', show);
  }, []);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={() => setOpen(false)} role="presentation">
      <section className="modal" role="dialog" aria-modal="true" aria-label="Keyboard shortcuts">
        <h2>Keyboard shortcuts</h2>
        <div className="shortcut-grid">
          <span>/</span>
          <p>Focus search</p>
          <span>g h</span>
          <p>Home</p>
          <span>g m</span>
          <p>Markets</p>
          <span>g p</span>
          <p>Portfolio</p>
          <span>g o</span>
          <p>Orders</p>
        </div>
      </section>
    </div>
  );
}
