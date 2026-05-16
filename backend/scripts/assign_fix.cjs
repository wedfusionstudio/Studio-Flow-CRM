const { createClient } = require('@supabase/supabase-js');
const supabase = createClient('https://rvprgiccbbowqryiurte.supabase.co', 'sb_publishable_XZttgoFZHmVLCKKKCsGAMA_-uXmTxh_');

async function assign() {
    const editorId = 'db704129-cab1-46d3-ab3b-7cf934233cb4'; // Sourav Editor's ID
    
    // ১. এক্সিস্টিং প্রজেক্টকে Sourav কে অ্যাসাইন করা
    const { error } = await supabase
        .from('Projects')
        .update({ 
            "assignedEditorId": editorId,
            "Editor Name": "Sourav Editor",
            "Status": "Active"
        })
        .match({ "Bride Name": "Arpan Mondal" }); // আপনার ডাটাবেসে থাকা একটি প্রজেক্টের নাম

    if (error) console.error('❌ Error:', error.message);
    else console.log('✅ Success! Arpan Mondal project is now assigned to you.');
}
assign();
