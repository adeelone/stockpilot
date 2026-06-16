import { Suspense, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { useAppStore } from './store';
import { Footer } from '../components/system/Footer';
import { NavBar } from '../components/system/NavBar';
import { ShortcutOverlay } from '../components/system/ShortcutOverlay';
import { useShortcuts } from '../hooks/useShortcuts';

export function AppShell() {
  const hydrate = useAppStore((state) => state.hydrate);
  useShortcuts();

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  return (
    <div className="app-shell">
      <NavBar />
      <main>
        <Suspense fallback={<div className="panel">Loading...</div>}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <ShortcutOverlay />
    </div>
  );
}
