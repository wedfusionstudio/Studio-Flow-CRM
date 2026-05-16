
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config();

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);

async function checkCounts() {
  const tables = [
    'Projects', 'Lock Date Bookings', 'Internal Notes', 'Invoices', 
    'FEEDBACK COMMENTS', 'Revision Queue', 'PROJECT OVERVIEW', 
    'Files', 'Production Progress', 'CLIENT LOGIN DETAILS'
  ];
  
  console.log('📊 Final Supabase Data Check:');
  for (const table of tables) {
    const { count, error } = await supabase
      .from(table)
      .select('*', { count: 'exact', head: true });
    
    if (error) {
      console.error(`   ❌ ${table}: ${error.message}`);
    } else {
      console.log(`   - ${table}: ${count} rows`);
    }
  }
}

checkCounts();
