import { useAppStore } from '../app/store';
import { deleteAllLocalData } from '../data/repo/localRepo';
import { syncPortfolio, supabaseSyncEnabled } from '../data/sync/supabase';

export function SettingsRoute() {
  const account = useAppStore((state) => state.account);
  const setTheme = useAppStore((state) => state.setTheme);
  const updateState = useAppStore((state) => state.updateState);

  return (
    <div className="stack">
      <header className="page-header">
        <h1>Settings</h1>
        <p>Theme, language, provider defaults, privacy, and data export.</p>
      </header>
      <section className="panel settings-panel">
        <label className="field">
          <span>Theme</span>
          <select value={account.theme} onChange={(event) => setTheme(event.target.value as typeof account.theme)}>
            <option value="dark">Dark</option>
            <option value="light">Light</option>
            <option value="black">True black</option>
          </select>
        </label>
        <label className="check-line">
          <input
            type="checkbox"
            checked={account.educationalMode}
            onChange={(event) => updateState({ account: { ...account, educationalMode: event.target.checked } })}
          />
          Educational mode
        </label>
        <label className="check-line">
          <input
            type="checkbox"
            checked={account.strictRealism}
            onChange={(event) => updateState({ account: { ...account, strictRealism: event.target.checked } })}
          />
          Strict realism
        </label>
        <button type="button" className="secondary" onClick={() => void syncPortfolio()}>
          Sync status: {supabaseSyncEnabled ? 'enabled' : 'disabled'}
        </button>
        <button type="button" className="danger" onClick={() => void deleteAllLocalData()}>
          Delete all local data
        </button>
      </section>
    </div>
  );
}
