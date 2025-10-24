import { createClient } from '@supabase/supabase-js'

export const supabaseUrl =
  'https://zrbawscccyufnoptltjc.supabase.co'
const supabaseKey =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpyYmF3c2NjY3l1Zm5vcHRsdGpjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjExNzYxMTUsImV4cCI6MjA3Njc1MjExNX0.fFNpJJVT70HcmQx7-q2c0NaHzKlZ2H9ofCK6EpDMuMY'
const supabase = createClient(supabaseUrl, supabaseKey)

export default supabase
