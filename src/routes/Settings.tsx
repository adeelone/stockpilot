import { useAppStore } from '../app/store';
import { deleteAllLocalData } from '../data/repo/localRepo';
import { syncPortfolio, supabaseSyncEnabled } from '../data/sync/supabase';
import { exportRows, toCsv } from '../lib/exportCsv';

export function SettingsRoute() {
  const account = useAppStore((state) => state.account);
  const orders = useAppStore((state) => state.orders);
  const fills = useAppStore((state) => state.fills);
  const lots = useAppStore((state) => state.lots);
  const activity = useAppStore((state) => state.activity);
  const setTheme = useAppStore((state) => state.setTheme);
  const updateState = useAppStore((state) => state.updateState);

  async function exportData() {
    const rows = exportRows({ orders, fills, lots, activity });
    const csv = await csvFromWorker(rows);
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'stockpilot-activity.csv';
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="stack">
      <header className="page-header">
        <h1>Settings</h1>
        <p>Theme, language, provider defaults, privacy, and data export.</p>
      </header>
      <section className="panel settings-panel">
        <label className="field">
          <span>Theme</span>
          <select
            value={account.theme}
            onChange={(event) => setTheme(event.target.value as typeof account.theme)}
          >
            <option value="dark">Dark</option>
            <option value="light">Light</option>
            <option value="black">True black</option>
          </select>
        </label>
        <label className="field">
          <span>Language</span>
          <select
            value={account.language}
            onChange={(event) =>
              updateState({
                account: { ...account, language: event.target.value as typeof account.language },
              })
            }
          >
            <option value="en">English</option>
            <option value="es">Spanish</option>
          </select>
        </label>
        <label className="field">
          <span>Region</span>
          <select
            value={account.region}
            onChange={(event) =>
              updateState({
                account: { ...account, region: event.target.value as typeof account.region },
              })
            }
          >
            <option value="US">United States</option>
            <option value="ES">Spain</option>
          </select>
        </label>
        <label className="field">
          <span>Data provider</span>
          <select
            value={account.provider}
            onChange={(event) =>
              updateState({
                account: { ...account, provider: event.target.value as typeof account.provider },
              })
            }
          >
            <option value="mock">Mock</option>
            <option value="finnhub">Finnhub proxy</option>
            <option value="alphavantage">Alpha Vantage proxy</option>
          </select>
        </label>
        <label className="field">
          <span>Default order type</span>
          <select
            value={account.defaultOrderType}
            onChange={(event) =>
              updateState({
                account: {
                  ...account,
                  defaultOrderType: event.target.value as typeof account.defaultOrderType,
                },
              })
            }
          >
            <option value="market">Market</option>
            <option value="limit">Limit</option>
            <option value="stop">Stop</option>
            <option value="stop-limit">Stop-limit</option>
            <option value="trailing-stop">Trailing stop</option>
          </select>
        </label>
        <label className="field">
          <span>Benchmark</span>
          <input
            value={account.benchmark}
            onChange={(event) =>
              updateState({ account: { ...account, benchmark: event.target.value.toUpperCase() } })
            }
          />
        </label>
        <label className="field">
          <span>Lot view</span>
          <select
            value={account.lotMethod}
            onChange={(event) =>
              updateState({
                account: { ...account, lotMethod: event.target.value as typeof account.lotMethod },
              })
            }
          >
            <option value="fifo">FIFO</option>
            <option value="average">Average cost</option>
          </select>
        </label>
        <div className="settings-grid">
          <label className="field">
            <span>Commission</span>
            <input
              type="number"
              min="0"
              step="0.01"
              value={account.feeConfig.commission}
              onChange={(event) =>
                updateState({
                  account: {
                    ...account,
                    feeConfig: { ...account.feeConfig, commission: Number(event.target.value) },
                  },
                })
              }
            />
          </label>
          <label className="field">
            <span>SEC fee bps</span>
            <input
              type="number"
              min="0"
              step="0.01"
              value={account.feeConfig.secFeeBps}
              onChange={(event) =>
                updateState({
                  account: {
                    ...account,
                    feeConfig: { ...account.feeConfig, secFeeBps: Number(event.target.value) },
                  },
                })
              }
            />
          </label>
          <label className="field">
            <span>TAF/share</span>
            <input
              type="number"
              min="0"
              step="0.0001"
              value={account.feeConfig.tafPerShare}
              onChange={(event) =>
                updateState({
                  account: {
                    ...account,
                    feeConfig: { ...account.feeConfig, tafPerShare: Number(event.target.value) },
                  },
                })
              }
            />
          </label>
        </div>
        <label className="check-line">
          <input
            type="checkbox"
            checked={account.educationalMode}
            onChange={(event) =>
              updateState({ account: { ...account, educationalMode: event.target.checked } })
            }
          />
          Educational mode
        </label>
        <label className="check-line">
          <input
            type="checkbox"
            checked={account.strictRealism}
            onChange={(event) =>
              updateState({ account: { ...account, strictRealism: event.target.checked } })
            }
          />
          Strict realism
        </label>
        <label className="check-line">
          <input
            type="checkbox"
            checked={account.marginSim}
            onChange={(event) =>
              updateState({ account: { ...account, marginSim: event.target.checked } })
            }
          />
          2x margin sim
        </label>
        <button type="button" className="secondary" onClick={() => void syncPortfolio()}>
          Sync status: {supabaseSyncEnabled ? 'enabled' : 'disabled'}
        </button>
        <button type="button" className="secondary" onClick={() => void exportData()}>
          Export CSV
        </button>
        <button type="button" className="danger" onClick={() => void deleteAllLocalData()}>
          Delete all local data
        </button>
      </section>
    </div>
  );
}

function csvFromWorker(rows: Record<string, unknown>[]) {
  if (typeof Worker === 'undefined') return Promise.resolve(toCsv(rows));

  return new Promise<string>((resolve) => {
    const worker = new Worker(new URL('../workers/export.worker.ts', import.meta.url), {
      type: 'module',
    });
    worker.onmessage = (event) => {
      resolve(event.data);
      worker.terminate();
    };
    worker.onerror = () => {
      resolve(toCsv(rows));
      worker.terminate();
    };
    worker.postMessage(rows);
  });
}
