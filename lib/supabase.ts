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
    if (!supabase) return;
    await supabase.from('quiz_sessions').insert({
      score,
      python_score: pythonScore,
      claudecode_score: claudeCodeScore,
    });
  } catch {
    // silently fail — quiz works without DB
  }
}
