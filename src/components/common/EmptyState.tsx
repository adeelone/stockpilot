export function EmptyState({ title, action }: { title: string; action?: string }) {
  return (
    <div className="empty-state">
      <h3>{title}</h3>
      {action ? <p>{action}</p> : null}
    </div>
  );
}
