const { createClient } = require('@supabase/supabase-js');
const supabase = createClient('https://rvprgiccbbowqryiurte.supabase.co', 'sb_publishable_XZttgoFZHmVLCKKKCsGAMA_-uXmTxh_');

async function finalFix() {
    console.log('🏗️ Updating all 4 Editors in Supabase...');

    const updates = [
        { name: 'Arpan Editor', pm: 'Arpan Studio Lead', role: 'Chief Editor', current: 2, completed: 45 },
        { name: 'Sourav Editor', pm: 'Subham Studio Lead', role: 'Senior Wedding Editor', current: 3, completed: 12 },
        { name: 'Priya Editor', pm: 'Subham Studio Lead', role: 'Cinematic Editor', current: 1, completed: 8 },
        { name: 'Rahul Editor', pm: 'Arpan Studio Lead', role: 'Junior Editor', current: 4, completed: 5 }
    ];

    for (const u of updates) {
        const { error } = await supabase
            .from('Editors')
            .update({
                assigned_pm: u.pm,
                role: u.role,
                current_projects: u.current,
                completed_projects: u.completed,
                editor_rating: 5.0,
                preferred_software: 'Adobe Premiere Pro',
                availability: true
            })
            .eq('name', u.name);

        if (error) console.error(`❌ Error updating ${u.name}:`, error.message);
        else console.log(`✅ Updated: ${u.name}`);
    }

    console.log('🚀 All Editors updated! Refresh your Supabase dashboard now.');
}

finalFix();
