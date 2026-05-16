const { createClient } = require('@supabase/supabase-js');
const supabase = createClient('https://rvprgiccbbowqryiurte.supabase.co', 'sb_publishable_XZttgoFZHmVLCKKKCsGAMA_-uXmTxh_');

async function inspect() {
    const { data, error } = await supabase.from('Projects').select('*').limit(1);
    if (data && data.length > 0) {
        console.log('📊 Projects Table Columns:', Object.keys(data[0]));
    } else {
        console.log('⚠️ Projects table is empty or error:', error?.message);
    }
}
inspect();
