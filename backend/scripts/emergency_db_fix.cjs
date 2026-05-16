const { createClient } = require('@supabase/supabase-js');
const supabase = createClient('https://rvprgiccbbowqryiurte.supabase.co', 'sb_publishable_XZttgoFZHmVLCKKKCsGAMA_-uXmTxh_');

async function forceUpdate() {
    console.log('⚡ Emergency Database Patching...');

    // সবার জন্য PM সেট করা
    const { error } = await supabase
        .from('Editors')
        .update({ 
            assigned_pm: 'Subham Studio Lead',
            role: 'Senior Wedding Editor',
            current_projects: 3,
            completed_projects: 15
        })
        .neq('id', '00000000-0000-0000-0000-000000000000'); // সবার জন্য আপডেট

    if (error) console.error('❌ Update Failed:', error.message);
    else console.log('✅ Success! All editor records updated with PM info.');
}
forceUpdate();
