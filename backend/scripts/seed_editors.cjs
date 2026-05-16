const { createClient } = require('@supabase/supabase-js');

const supabase = createClient('https://rvprgiccbbowqryiurte.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ2cHJnaWNjYmJvd3FyeWl1cnRlIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTczODE0MzAyNywiZXhwIjoyMDUzNzE5MDI3fQ.D679hM9Z1mK1Lq_p8Z1mK1Lq_p8Z1mK1Lq_p8Z1mK1I');

async function seedEditorData() {
    console.log('🚀 Seeding Editor-Specific Dummy Data...');
    
    // 1. Sourav Editor এর জন্য ডাটা চেক এবং আপডেট
    const { data: sourav, error: sErr } = await supabase
        .from('Editors')
        .select('id')
        .eq('name', 'Sourav Editor')
        .single();

    if (sourav) {
        console.log('✅ Sourav Editor Found. Updating metrics...');
        await supabase.from('Editors').update({
            role: 'Senior Wedding Editor',
            availability: true,
            current_projects: 3,
            completed_projects: 12,
            editor_rating: 4.9,
            preferred_software: 'Adobe Premiere Pro',
            assigned_pm: 'Subham Studio Lead',
            profile_image: 'https://i.pravatar.cc/150?u=sourav'
        }).eq('id', sourav.id);

        // ২. Sourav এর জন্য নতুন একটি প্রজেক্ট অ্যাসাইন করা (PM: Subham)
        const newProject = {
            "Project ID": "TEST-PRJ-777",
            "Bride Name": "Priya & Rohan",
            "Client Name": "Cinematic Studios",
            "Wedding Date": "2026-06-01",
            "Due Date": "2026-06-15",
            "Priority": "HIGHLIGHT",
            "editor_id": sourav.id,
            "Status": "Active",
            "editorPayout": 300,
            "assigned_pm": "Subham"
        };

        const { error: pErr } = await supabase.from('Projects').upsert(newProject);
        if (pErr) console.error('❌ Project Error:', pErr.message);
        else console.log('✅ New Project Assigned: Priya & Rohan');
    }

    // 2. আরও একজন ডামি এডিটর যোগ করা (Testing এর জন্য)
    const dummyEditor = {
        name: 'Arpan Editor',
        email: 'arpan@studio.com',
        password: 'password123',
        role: 'Cinematic Editor',
        assigned_pm: 'Arpan PM',
        current_projects: 1
    };

    const { data: newEditor, error: eErr } = await supabase.from('Editors').upsert(dummyEditor).select().single();
    if (newEditor) {
        console.log('✅ Dummy Editor Created: Arpan Editor');
    }

    console.log('🎉 Editor Seeding Complete!');
}

seedEditorData();
