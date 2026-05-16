require('dotenv').config({ path: './.env' });
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

async function seedData() {
    console.log('🌱 Seeding dummy projects for Sourav Editor...');
    
    // 1. Get Editor ID
    const { data: editor, error: eErr } = await supabase
        .from('Editors')
        .select('id')
        .eq('name', 'Sourav Editor')
        .single();

    if (eErr || !editor) {
        console.error('❌ Editor not found:', eErr?.message);
        return;
    }

    const editorId = editor.id;

    // 2. Dummy Projects
    const projects = [
        {
            "Project ID": "DUMMY-001",
            "Bride Name": "Akshay & Priya",
            "Client Name": "Cinematic Studios",
            "Wedding Date": "2026-05-15",
            "Due Date": "2026-05-29",
            "Priority": "FULL FILM",
            "editor_id": editorId,
            "Status": "Active",
            "editorPayout": 450
        },
        {
            "Project ID": "DUMMY-002",
            "Bride Name": "Arpan & Sneha",
            "Client Name": "Cinematic Studios",
            "Wedding Date": "2026-05-10",
            "Due Date": "2026-05-23",
            "Priority": "HIGHLIGHT",
            "editor_id": editorId,
            "Status": "Review",
            "editorPayout": 250
        },
        {
            "Project ID": "DUMMY-003",
            "Bride Name": "Amrita & Rahul",
            "Client Name": "Cinematic Studios",
            "Wedding Date": "2026-05-01",
            "Due Date": "2026-05-12",
            "Priority": "TEASER",
            "editor_id": editorId,
            "Status": "Completed",
            "editorPayout": 150
        }
    ];

    for (const p of projects) {
        const { error } = await supabase.from('Projects').upsert(p);
        if (error) console.error(`❌ Error seeding ${p['Bride Name']}:`, error.message);
        else console.log(`✅ Seeded: ${p['Bride Name']}`);
    }

    // 3. Update Editor Metrics
    await supabase.from('Editors').update({
        current_projects: 2,
        completed_projects: 1
    }).eq('id', editorId);

    console.log('🚀 Seeding complete!');
}

seedData();
