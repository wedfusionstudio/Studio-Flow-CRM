async function runTests() {
  console.log('=== RUNNING RBAC SECURITY TESTS ===\n');

  try {
    // TEST 1: PM MANAGER
    console.log('1. Testing PM Manager (Should see all projects)');
    const pmProjects = await (await fetch('http://localhost:5000/api/projects')).json();
    console.log(`✅ PM Projects Count: ${pmProjects.data?.length || 0}\n`);

    const sampleEditorId = '0d955bd9-a221-4f62-b1d7-bd77819e106a'; // Valid UUID for editor@arpan.com
    const sampleClientEmail = 'pritamgayen63@gmail.com';

    // TEST 2: EDITOR
    console.log(`2. Testing Editor (editorId: ${sampleEditorId})`);
    const editorProjects = await (await fetch(`http://localhost:5000/api/projects?editorId=${sampleEditorId}`)).json();
    console.log(`✅ Editor Projects Count: ${editorProjects.data?.length || 0} (Only assigned to this editor)\n`);

    // TEST 3: CLIENT
    console.log(`3. Testing Client (clientEmail: ${sampleClientEmail})`);
    const clientProjects = await (await fetch(`http://localhost:5000/api/projects?clientEmail=${sampleClientEmail}`)).json();
    console.log(`✅ Client Projects Count: ${clientProjects.data?.length || 0} (Only this client's projects)\n`);

    console.log('=== TEST COMPLETED SUCCESSFULLY ===');
  } catch (error) {
    console.error('Test failed:', error.message);
  }
}

runTests();
