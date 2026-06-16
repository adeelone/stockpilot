export const supabaseSyncEnabled = import.meta.env.VITE_ENABLE_SUPABASE_SYNC === 'true';

export async function syncPortfolio() {
  if (!supabaseSyncEnabled) return { status: 'disabled' as const };
  return { status: 'not-configured' as const };
}
