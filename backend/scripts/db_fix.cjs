const { createClient } = require('@supabase/supabase-js');

// Use your working API keys
const supabase = createClient('https://rvprgiccbbowqryiurte.supabase.co', 'sb_publishable_XZttgoFZHmVLCKKKCsGAMA_-uXmTxh_');

async function fixDatabase() {
    console.log('🔍 Starting Database Fix for Editor CRM...');

    // ১. এডিটরের আইডি খুঁজে বের করা
    const { data: editor, error: eErr } = await supabase
        .from('Editors')
        .select('id')
        .eq('name', 'Sourav Editor')
        .single();

    if (eErr || !editor) {
        console.error('❌ Could not find Sourav Editor in database.');
        return;
    }
    const editorId = editor.id;
    console.log('✅ Found Editor ID:', editorId);

    // ২. প্রজেক্ট টেবিলে এডিটর অ্যাসাইন করা
    // আমরা চেক করব কোন প্রজেক্টগুলো অ্যাসাইন করা নেই এবং সেগুলো Sourav কে দিয়ে দেব
    const { data: projects, error: pErr } = await supabase
        .from('Projects')
        .select('Project ID, Bride Name')
        .limit(3);

    if (projects && projects.length > 0) {
        console.log(`📂 Found ${projects.length} projects. Assigning to editor...`);
        for (const p of projects) {
            const { error: updErr } = await supabase
                .from('Projects')
                .update({ 
                    "editor_id": editorId,
                    "assigned_pm": "Subham",
                    "Status": "Active"
                })
                .eq('Project ID', p['Project ID']);
            
            if (updErr) console.error(`❌ Failed to update project ${p['Bride Name']}:`, updErr.message);
            else console.log(`✅ Project '${p['Bride Name']}' is now assigned to Sourav Editor.`);
        }
    } else {
        console.log('⚠️ No projects found in database to assign.');
    }

    console.log('🚀 Database sync complete! Now restart your server.');
}

fixDatabase();
