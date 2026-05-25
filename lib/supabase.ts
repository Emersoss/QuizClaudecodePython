import { createClient, SupabaseClient } from '@supabase/supabase-js';

let client: SupabaseClient | null = null;

function getClient(): SupabaseClient | null {
  if (client) return client;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !url.startsWith('http') || !key) return null;
  client = createClient(url, key);
  return client;
}

export async function saveSession(score: number, pythonScore: number, claudeCodeScore: number) {
  try {
    const supabase = getClient();
    if (!supabase) {
      console.warn('[Supabase] client not initialized — check NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY');
      return;
    }
    const { error } = await supabase.from('quiz_sessions').insert({
      score,
      python_score: pythonScore,
      claudecode_score: claudeCodeScore,
    });
    if (error) console.error('[Supabase] insert error:', error);
  } catch (err) {
    console.error('[Supabase] unexpected error:', err);
  }
}
