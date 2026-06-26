import { createClient, type SupabaseClient } from "@supabase/supabase-js"
import { config } from "../config/env.js"

let adminClient: SupabaseClient | null = null

export function getSupabaseAdmin() {
  if (!config.supabaseUrl || !config.supabaseServiceRoleKey) {
    throw new Error("Supabase admin client is not configured")
  }

  adminClient ??= createClient(config.supabaseUrl, config.supabaseServiceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  })

  return adminClient
}

export function isSupabaseConfigured() {
  return config.isSupabaseConfigured
}
