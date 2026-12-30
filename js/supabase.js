// PairBook - Supabase Connection - CONFIRMED
const SUPABASE_URL = "https://cfrblljeyidsccnuywgt.supabase.co";
const SUPABASE_KEY = "sb_publishable_pbuNtdoUW4MNOWI_lLxXNQ_6Aor4tC9";

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Helper - taake baad me aasan ho
window.pbSupabase = supabaseClient;
window.SUPABASE_URL = SUPABASE_URL;
