import "server-only";
import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { env, hasDb } from "./env";

let client: SupabaseClient | null = null;
export function db() {
  if (!hasDb()) throw new Error("Supabase chưa được cấu hình");
  if (!client) client = createClient(env.supabaseUrl, env.supabaseKey, { auth: { persistSession: false } });
  return client;
}

export type Choice = "yes" | "time" | "friend";
export type ResponseRow = {
  id: string;
  response_code: string;
  client_key: string;
  name: string;
  choice: Choice;
  message: string | null;
  is_test: boolean;
  created_at: string;
  email_status: "pending" | "sent" | "failed";
  email_attempts: number;
  email_error: string | null;
  email_id: string | null;
};
