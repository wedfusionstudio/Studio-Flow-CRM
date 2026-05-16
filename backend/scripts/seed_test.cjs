const { createClient } = require('@supabase/supabase-js');
const supabase = createClient('https://rvprgiccbbowqryiurte.supabase.co', 'sb_publishable_XZttgoFZHmVLCKKKCsGAMA_-uXmTxh_');

async function seed() {
    console.log('🏗️ Creating Test Project for Sourav Editor...');
    
    const editorId = 'db704129-cab1-46d3-ab3b-7cf934233cb4'; // Sourav's Verified ID

    const testProject = {
        "Project ID": "PRO-LIVE-999",
        "Bride Name": "Amrita Wedding",
        "Client Name": "Cinematic Studios",
        "Wedding Date": "2026-05-20",
        "Due Date": "2026-06-05",
        "Priority": "HIGHLIGHT FILM",
        "editor_id": editorId,
        "Status": "Active",
        "editorPayout": 500,
        "assigned_pm": "Subham"
    };

    const { error } = await supabase.from('Projects').upsert(testProject);
    if (error) console.error('❌ Error:', error.message);
    else console.log('✅ Success! Project "Amrita Wedding" is now live on your dashboard.');
}
seed();
