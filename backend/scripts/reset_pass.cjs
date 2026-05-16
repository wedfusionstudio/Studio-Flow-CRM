const { createClient } = require('@supabase/supabase-js');
const supabase = createClient('https://rvprgiccbbowqryiurte.supabase.co', 'sb_publishable_XZttgoFZHmVLCKKKCsGAMA_-uXmTxh_');

async function resetPass() {
    console.log('🔑 Resetting password for Sourav Editor...');
    const { error } = await supabase
        .from('Editors')
        .update({ password: 'password123' })
        .eq('email', 'sourav@editor.com');

    if (error) console.error('❌ Error:', error.message);
    else console.log('✅ Success! You can now login with "password123".');
}
resetPass();
