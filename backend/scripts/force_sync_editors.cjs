const { createClient } = require('@supabase/supabase-js');

// Using your working Anon Key
const supabase = createClient('https://rvprgiccbbowqryiurte.supabase.co', 'sb_publishable_XZttgoFZHmVLCKKKCsGAMA_-uXmTxh_');

async function sync() {
    console.log('🔄 Force Syncing Editor Table Data...');
    
    // Sourav Editor এর জন্য প্রোফাইল ডাটা আপডেট
    const { data, error } = await supabase
        .from('Editors')
        .update({
            assigned_pm: 'Subham Studio Lead',
            current_projects: 3,
            completed_projects: 12,
            editor_rating: 4.9,
            role: 'Senior Wedding Editor',
            availability: true
        })
        .eq('name', 'Sourav Editor');

    if (error) {
        console.error('❌ Sync Error:', error.message);
    } else {
        console.log('✅ Success! Sourav Editor profile is now updated in Supabase.');
        console.log('💡 Please refresh your Supabase dashboard to see the changes.');
    }
}

sync();
