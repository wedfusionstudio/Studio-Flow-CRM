const { createClient } = require('@supabase/supabase-js');
const supabase = createClient('https://rvprgiccbbowqryiurte.supabase.co', 'sb_publishable_XZttgoFZHmVLCKKKCsGAMA_-uXmTxh_');

async function listEditors() {
    console.log('📋 Fetching all editors from Supabase...');
    const { data, error } = await supabase.from('Editors').select('*');
    if (error) {
        console.error('❌ Error:', error.message);
    } else {
        console.log('✅ Found Editors:');
        data.forEach((e, i) => {
            console.log(`${i+1}. Name: "${e.name}", Email: "${e.email}", ID: ${e.id}`);
        });
    }
}
listEditors();
