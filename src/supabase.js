import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://nxiyqrftrqrpwsngbqtv.supabase.co'
const supabaseKey = 'sb_publishable_HOj-GNm3hYlkQZFvTWoEig_nU_Q4xd0'

export const supabase = createClient(supabaseUrl, supabaseKey)