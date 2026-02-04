import { createClient } from '@supabase/supabase-js';

// 請將下方的 URL 和 Key 替換為您在 Supabase Dashboard 獲得的資訊
// 注意：由於這是純前端應用，API Key 會暴露在瀏覽器中。
// 對於內部使用的工具通常可接受，但請確保開啟 Row Level Security (RLS) 並限制網域。
const SUPABASE_URL = 'https://nepzfztevmckvztlgsup.supabase.co'; 
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5lcHpmenRldm1ja3Z6dGxnc3VwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAxNTY5OTUsImV4cCI6MjA4NTczMjk5NX0.5cejZiQQ9X41GyYAy_Y_5ZiAyLBVyRd0eILfuhaMuSs';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);