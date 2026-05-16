import express from 'express';
import { google } from 'googleapis';
import { createClient } from '@supabase/supabase-js';
import multer from 'multer';
import dotenv from 'dotenv';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Serve BOTH CRM frontend files directly from backend
app.use('/editor', express.static(path.join(__dirname, '../EDITOR_CRM')));

// Dynamic root serving based on port (Optional but safer)
app.use('/', (req, res, next) => {
    if (req.headers.host && req.headers.host.includes('5101')) {
        return express.static(path.join(__dirname, '../EDITOR_CRM'))(req, res, next);
    }
    express.static(path.join(__dirname, '..'))(req, res, next);
});

const PORT = process.env.PORT || 5000;

// Initialize auth
// ── Google OAuth2 Client ──
const oauth2Client = new google.auth.OAuth2(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  process.env.GOOGLE_REDIRECT_URI
);

// Load saved token if exists
const TOKEN_PATH = path.join(__dirname, 'token.json');
if (fs.existsSync(TOKEN_PATH)) {
  const token = JSON.parse(fs.readFileSync(TOKEN_PATH));
  oauth2Client.setCredentials(token);
}

// ── Google Drive Client (Now using OAuth2) ──
const drive = google.drive({ version: 'v3', auth: oauth2Client });

// ── Supabase Client (Standard Access) ──
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);

// ── Multer (memory storage for upload) ──
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024 * 1024 } // 2GB Limit
});

// --- Editor CRM Endpoints ---

// 1. Editor Registration
app.post('/api/editors/register', async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const { data, error } = await supabase
      .from('Editors')
      .insert({ name, email, password })
      .select()
      .single();

    if (error) throw error;
    res.status(201).json({ success: true, editor: data });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// 2. Editor Login
app.post('/api/editors/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const { data: editor, error } = await supabase
      .from('Editors')
      .select('id, name, email, role, availability, current_projects, completed_projects, editor_rating, preferred_software, profile_image')
      .eq('email', email)
      .eq('password', password)
      .single();

    if (error || !editor) throw new Error('Invalid email or password');
    res.json({ success: true, editor: editor });
  } catch (error) {
    res.status(401).json({ success: false, message: error.message });
  }
});

// 3. Get Projects assigned to a specific Editor
app.get('/api/editors/:editorId/projects', async (req, res) => {
  const { editorId } = req.params;
  try {
    const { data, error } = await supabase
      .from('Projects')
      .select('*')
      .eq('assignedEditorId', editorId);

    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// 4. Update Project Status (By Editor or Admin)
app.post('/api/projects/update-status', async (req, res) => {
  const { projectId, status } = req.body;
  try {
    const { data, error } = await supabase
      .from('Projects')
      .update({ "Status": status })
      .eq('Project ID', projectId);

    if (error) throw error;
    res.json({ success: true, message: 'Status updated successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ── AUTHENTICATION ENDPOINTS ──
app.get('/api/auth/google', (req, res) => {
  const url = oauth2Client.generateAuthUrl({
    access_type: 'offline',
    scope: ['https://www.googleapis.com/auth/drive', 'https://www.googleapis.com/auth/drive.file'],
    prompt: 'consent'
  });
  res.redirect(url);
});

app.get('/oauth2callback', async (req, res) => {
  try {
    const { code } = req.query;
    const { tokens } = await oauth2Client.getToken(code);
    oauth2Client.setCredentials(tokens);
    fs.writeFileSync(TOKEN_PATH, JSON.stringify(tokens));
    res.send('<h1>Authentication Successful!</h1><p>You can now close this tab and go back to the CRM.</p>');
  } catch (error) {
    res.status(500).send('Authentication failed: ' + error.message);
  }
});

// Update Production Progress endpoint
app.post('/api/production/update', async (req, res) => {
  try {
    const { projectId, status, dateField, dateValue } = req.body;

    // 1. Update status in PROJECT OVERVIEW
    if (status) {
      const { error: ovError } = await supabase
        .from('PROJECT OVERVIEW')
        .update({ 'Production Workflow': status })
        .eq('CLIENT PROJECT ID', projectId);
      
      // Also update main Projects table status
      await supabase
        .from('Projects')
        .update({ 'Status': status })
        .eq('Project ID', projectId);
    }

    // 2. Update date in Production Progress
    if (dateField && dateValue) {
      const { data: currentProg } = await supabase
        .from('Production Progress')
        .select('Production Dates')
        .eq('CLIENT PROJECT ID', projectId)
        .maybeSingle();
      
      let productionDates = {};
      if (currentProg && currentProg['Production Dates']) {
        try {
          productionDates = typeof currentProg['Production Dates'] === 'string' 
            ? JSON.parse(currentProg['Production Dates']) 
            : currentProg['Production Dates'];
        } catch (e) {
          productionDates = {};
        }
      }

      const jsonKey = dateField.replace(' Date', '');
      productionDates[jsonKey] = dateValue;

      if (currentProg) {
        const { error: progError } = await supabase
          .from('Production Progress')
          .update({ 'Production Dates': JSON.stringify(productionDates) })
          .eq('CLIENT PROJECT ID', projectId);
        if (progError) throw progError;
      } else {
        // Fallback to Projects table if PROJECT OVERVIEW is missing
        const { data: overview } = await supabase
          .from('PROJECT OVERVIEW')
          .select('CLIENT NAME, COUPLE NAME')
          .eq('CLIENT PROJECT ID', projectId)
          .maybeSingle();

        let clientName = 'N/A';
        let coupleName = 'N/A';

        if (overview) {
          clientName = overview['CLIENT NAME'];
          coupleName = overview['COUPLE NAME'];
        } else {
          const { data: mainProject } = await supabase
            .from('Projects')
            .select('"Client Name", "Project Name"')
            .eq('Project ID', projectId)
            .maybeSingle();
          if (mainProject) {
            clientName = mainProject['Client Name'] || 'N/A';
            coupleName = mainProject['Project Name'] || 'N/A';
          }
        }

        const { error: insertError } = await supabase
          .from('Production Progress')
          .insert({
            'CLIENT PROJECT ID': projectId,
            'Production Dates': JSON.stringify(productionDates),
            'CLIENT NAME': clientName,
            'COUPLE NAME': coupleName,
            'Production Workflow': status || 'Footage Received'
          });
        if (insertError) throw insertError;
      }
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Error updating production:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ── BACKEND START ──

// Get Projects endpoint
app.get('/api/projects', async (req, res) => {
  try {
    const { editorId, clientEmail } = req.query;
    let query = supabase.from('Projects').select('*');

    // 1. Apply role-based filtering
    if (editorId) {
      // Filter directly in Projects table by assignedEditorId
      query = query.eq('assignedEditorId', editorId);
    } else if (clientEmail) {
      // Use PROJECT OVERVIEW to find project IDs for this client
      const { data: overviews, error: ovError } = await supabase
        .from('PROJECT OVERVIEW')
        .select('"CLIENT PROJECT ID"')
        .eq('CLIENT EMAIL', clientEmail);
      
      if (ovError) {
        console.error('Overview fetch error:', ovError);
        return res.status(500).json({ success: false, error: ovError.message });
      }
      
      const ids = (overviews || []).map(o => o['CLIENT PROJECT ID']).filter(Boolean);
      
      if (ids.length > 0) {
        query = query.in('Project ID', ids);
      } else {
        return res.json({ success: true, data: [] });
      }
    }

    const { data: projectsData, error } = await query;

    if (error) throw error;

    // Fetch all assigned_editor_id from PROJECT OVERVIEW so we can map editorId
    const projectIds = projectsData.map(d => (d['Project ID'] || '').trim()).filter(Boolean);
    let overviewMap = {};
    if (projectIds.length > 0) {
      const { data: overviews } = await supabase
        .from('PROJECT OVERVIEW')
        .select('"CLIENT PROJECT ID", assigned_editor_id')
        .in('CLIENT PROJECT ID', projectIds);
      (overviews || []).forEach(o => {
        if (o['CLIENT PROJECT ID']) overviewMap[o['CLIENT PROJECT ID']] = o.assigned_editor_id;
      });
    }

    const projects = projectsData.map((data, index) => {
      const total = parseFloat(data['Total Amount'] || data['Budget'] || data['Total Value']) || 0;
      const paid = parseFloat(data['Paid Amount'] || data['Paid'] || data['Deposit']) || 0;
      const projectId = (data['Project ID'] || data['ID'] || '').trim();

      const p = {
        id: projectId,
        coupleName: (data['Project Name'] || data['Couple Name'] || data['Name'] || '').trim(),
        clientStudio: (data['Client Name'] || data['Studio'] || data['Client'] || '').trim(),
        editorName: (data['Editor Name'] || data['Editor'] || 'Unassigned').trim(),
        editorId: data['assignedEditorId'] || overviewMap[projectId] || null,
        status: (data['Status'] || data['State'] || data['Phase'] || '').toLowerCase().trim(),
        priority: (data['Priority'] || 'Normal').toLowerCase().trim(),
        progress: parseInt(data['Progress'] || data['% Done'] || 0) || 0,
        deliveryDeadline: (data['Due Date'] || data['Deadline'] || data['Delivery Date'] || '').trim(),
        totalValue: total,
        paidAmount: paid,
        remainingAmount: total - paid,
        editorPayout: Number(data.editorPayout || data['editorPayout'] || data['editor_payout'] || 0),
        footageLink: (data['Drive Link'] || data['Footage'] || '').trim(),
        clientInstructions: (data['Notes'] || data['Instructions'] || '').trim()
      };

      return p;
    });

    res.json({ success: true, data: projects });
  } catch (error) {
    console.warn('⚠️ Supabase error:', error.message);
    res.status(500).json({ success: false, error: 'Storage access failed' });
  }
});

// ── UNIFIED LOGIN (Client, Editor, PM) ──
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Email and password are required' });
    }

    // 1. Check Client Table
    const { data: clients, error: clientError } = await supabase
      .from('CLIENT LOGIN DETAILS')
      .select('*')
      .eq('EMAIL', email)
      .eq('PASSWORD', password);

    if (clients && clients.length > 0) {
      return res.json({
        success: true,
        role: 'client',
        email,
        profileName: clients[0]['Profile Name'] || email.split('@')[0].toUpperCase(),
        data: clients[0]
      });
    }

    // 2. Check Editor Table
    const { data: editors, error: editorError } = await supabase
      .from('Editors')
      .select('*')
      .eq('email', email)
      .eq('password', password);

    if (editors && editors.length > 0) {
      return res.json({
        success: true,
        role: 'editor',
        email,
        profileName: editors[0].name,
        editorId: editors[0].id,
        data: editors[0]
      });
    }

    // 3. Check PM Management Table (Using existing table for PM Login)
    const { data: pms, error: pmError } = await supabase
      .from('pm_management')
      .select('*')
      .eq('email', email)
      .eq('password', password)
      .limit(1);

    if (pms && pms.length > 0) {
      return res.json({
        success: true,
        role: 'pm',
        email,
        profileName: 'Project Manager',
        data: pms[0]
      });
    }

    // No user found
    res.status(401).json({ success: false, error: 'Invalid email or password' });

  } catch (error) {
    console.error('Unified Login error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});
// ── GET ALL EDITORS ──
app.get('/api/editors', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('Editors')
      .select('*')
      .order('name', { ascending: true });

    if (error) throw error;
    res.json({ success: true, data });
  } catch (error) {
    console.error('Error fetching editors:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ── GET OVERVIEW DATA ──
app.get('/api/overview', async (req, res) => {
  try {
    const { editorId, clientEmail } = req.query;
    let query = supabase.from('PROJECT OVERVIEW').select('*');

    if (editorId) {
      query = query.eq('assigned_editor_id', editorId);
    }
    if (clientEmail) {
      query = query.eq('CLIENT EMAIL', clientEmail);
    }

    const { data, error } = await query;

    if (error) throw error;
    res.json({ success: true, data });
  } catch (error) {
    console.error('Error fetching overview data:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ── ASSIGN PROJECT TO EDITOR ──
app.patch('/api/projects/assign/:projectId', async (req, res) => {
  try {
    const { projectId } = req.params;
    const { editorId, editorName, editorPayout } = req.body;

    // 1. Update PROJECT OVERVIEW table (for access control)
    const { error: ovError } = await supabase
      .from('PROJECT OVERVIEW')
      .update({ assigned_editor_id: editorId })
      .eq('CLIENT PROJECT ID', projectId);

    if (ovError) throw ovError;

    // 2. Update Projects table (for displaying editor name and id)
    const { error: projError } = await supabase
      .from('Projects')
      .update({ 
        'Editor Name': editorName || 'Assigned',
        'assignedEditorId': editorId,
        'editorPayout': editorPayout || 0
      })
      .eq('Project ID', projectId);

    if (projError) console.warn('Warning: Could not update Editor Name in Projects table:', projError.message);

    res.json({ success: true, message: 'Project assigned successfully' });
  } catch (error) {
    console.error('Error assigning project:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ── GET PM MANAGEMENT DATA ──
app.get('/api/pm-management', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('pm_management')
      .select('*');

    if (error) throw error;
    res.json({ success: true, data });
  } catch (error) {
    console.error('Error fetching PM management data:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ── UPDATE PM MANAGEMENT DATA ──
app.patch('/api/pm-management/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const { data, error } = await supabase
      .from('pm_management')
      .update(updates)
      .eq('id', id)
      .select();

    if (error) throw error;
    res.json({ success: true, data: data[0] });
  } catch (error) {
    console.error('Error updating PM management:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ── GET INTERNAL NOTES ──
app.get('/api/internal-notes', async (req, res) => {
  try {
    const { editorId, clientEmail } = req.query;
    let query = supabase.from('Internal Notes').select('*');

    if (editorId || clientEmail) {
      const { data: projs } = await supabase.from('Projects').select('Project ID')
        .match(editorId ? { assigned_editor_id: editorId } : { clientEmail: clientEmail });
      const ids = (projs || []).map(p => p['Project ID']);
      query = query.in('PROJECT_ID', ids);
    }

    const { data, error } = await query;
    if (error) throw error;
    res.json({ success: true, data });
  } catch (error) {
    console.error('Error fetching internal notes:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});
// ── GET INVOICES ──
app.get('/api/invoices', async (req, res) => {
  try {
    const { editorId, clientEmail } = req.query;
    let query = supabase.from('Invoices').select('*');

    if (clientEmail) {
      // Invoices table doesn't have clientEmail, so we join with Projects
      // For simplicity, let's assume we filter by PROJECT_ID list
      // Or we can add a join. Let's try simple filtering first if possible.
      // Better: Fetch projects first to get IDs.
      const { data: projs } = await supabase.from('Projects').select('Project ID').eq('clientEmail', clientEmail);
      const ids = (projs || []).map(p => p['Project ID']);
      query = query.in('PROJECT_ID', ids);
    }

    const { data, error } = await query;

    if (error) throw error;
    res.json({ success: true, data });
  } catch (error) {
    console.error('Error fetching invoices:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ── GET REVISIONS ──
app.get('/api/revisions', async (req, res) => {
  try {
    const { editorId, clientEmail } = req.query;
    let query = supabase.from('Revision Queue').select('*');

    if (editorId) {
      // If editorId is provided, we need to join with Projects to check assignment
      const { data: projs } = await supabase.from('Projects').select('Project ID').eq('assigned_editor_id', editorId);
      const ids = (projs || []).map(p => p['Project ID']);
      query = query.in('PROJECT_ID', ids);
    }
    if (clientEmail) {
      const { data: projs } = await supabase.from('Projects').select('Project ID').eq('clientEmail', clientEmail);
      const ids = (projs || []).map(p => p['Project ID']);
      query = query.in('PROJECT_ID', ids);
    }

    const { data, error } = await query;

    if (error) throw error;
    res.json({ success: true, data });
  } catch (error) {
    console.error('Error fetching revisions:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ── GET COUPON DETAILS ──
app.get('/api/coupons/:code', async (req, res) => {
  try {
    const { code } = req.params;
    const { data, error } = await supabase
      .from('coupons')
      .select('*')
      .eq('code', code.toUpperCase())
      .single();

    if (error || !data) {
      return res.status(404).json({ success: false, error: 'Invalid coupon code' });
    }

    res.json({ success: true, data });
  } catch (error) {
    console.error('Coupon validation error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ── SUBMIT NEW REVISION ──
app.post('/api/revisions', async (req, res) => {
  try {
    const {
      projectId,
      coupleName,
      projectName,
      version,
      notes,
      priority,
      status,
      deadline,
      dateSubmitted
    } = req.body;

    const { data: newRow, error } = await supabase
      .from('Revision Queue')
      .insert({
        'PROJECT_ID': projectId,
        'COUPLE_NAME': coupleName,
        'PROJECT_NAME': projectName,
        'VERSION': version,
        'NOTES': notes,
        'PRIORITY': priority,
        'STATUS': status,
        'DEADLINE': deadline,
        'DATE_SUBMITTED': dateSubmitted
      })
      .select();

    if (error) throw error;
    res.json({ success: true, data: newRow[0] });
  } catch (error) {
    console.error('Error submitting revision:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});


// ── UPDATE REVISION STATUS OR DEADLINE ──
app.patch('/api/revisions', async (req, res) => {
  try {
    const { projectId, version, status, deadline } = req.body;

    const { error } = await supabase
      .from('Revision Queue')
      .update({ STATUS: status, DEADLINE: deadline })
      .eq('PROJECT_ID', projectId)
      .eq('VERSION', version);

    if (error) throw error;

    res.json({ success: true, message: 'Revision updated successfully' });
  } catch (error) {
    console.error('Error updating revision:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});


// ── CREATE NEW INVOICE ──
app.post('/api/invoices', async (req, res) => {
  try {
    const {
      projectId,
      invoiceId,
      description,
      issueDate,
      dueDate,
      amount,
      status,
      invoiceLink
    } = req.body;

    const { data: newRow, error } = await supabase
      .from('Invoices')
      .insert({
        'INVOICE_ID': invoiceId,
        'PROJECT_ID': projectId,
        'DESCRIPTION': description,
        'ISSUE_DATE': issueDate,
        'DUE_DATE': dueDate,
        'AMOUNT': amount,
        'STATUS': status,
        'INVOICE LINK': invoiceLink
      })
      .select();

    if (error) throw error;
    res.json({ success: true, data: newRow[0] });
  } catch (error) {
    console.error('Error creating invoice:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ── GET FILE LINKS ──
app.get('/api/file-links', async (req, res) => {
  try {
    const { editorId, clientEmail } = req.query;
    let query = supabase.from('Files').select('*');

    if (editorId || clientEmail) {
      const { data: projs } = await supabase.from('Projects').select('Project ID')
        .match(editorId ? { assigned_editor_id: editorId } : { clientEmail: clientEmail });
      const ids = (projs || []).map(p => p['Project ID']);
      query = query.in('PROJECT_ID', ids);
    }

    const { data, error } = await query;
    if (error) throw error;
    res.json({ success: true, data });
  } catch (error) {
    console.error('Error fetching file links:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ── SAVE INTERNAL NOTE ──
app.post('/api/internal-notes', async (req, res) => {
  try {
    const { projectId, category, text, author } = req.body;

    const timestamp = new Date().toLocaleString('en-US', {
      month: 'short', day: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit', hour12: true
    });

    const { error } = await supabase
      .from('Internal Notes')
      .insert({
        'NOTE_ID': `NOTE-${Date.now()}`,
        'PROJECT_ID': projectId,
        'NOTE_CATEGORY': category,
        'NOTE_TEXT': text,
        'AUTHOR_NAME': author || 'Team Member',
        'TIMESTAMP': timestamp
      });

    if (error) throw error;
    res.json({ success: true, message: 'Note saved successfully' });
  } catch (error) {
    console.error('Error saving note:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});
app.post('/api/projects', async (req, res) => {
  try {
    const newProject = req.body;
    const projectId = newProject.id || `PRJ-${Math.floor(Math.random() * 9000) + 1000}`;
    const total = Number(newProject.totalValue) || 0;
    const paid = Number(newProject.paidAmount) || 0;

    const projectData = {
      id: projectId,
      coupleName: newProject.coupleName || '',
      clientName: newProject.clientName || '',
      clientEmail: newProject.clientEmail || '',
      editorName: newProject.editorName || 'Unassigned',
      status: newProject.status || 'Active',
      priority: newProject.priority || 'Normal',
      progress: newProject.progress || 0,
      deliveryDeadline: newProject.deliveryDeadline || '',
      videoType: newProject.videoType || 'Highlight',
      totalValue: total,
      paidAmount: paid,
      remainingAmount: total - paid,
      footageLink: newProject.footageLink || '',
      clientInstructions: newProject.clientInstructions || ''
    };

    // 1. Write to Projects table
    const { error: projError } = await supabase
      .from('Projects')
      .insert({
        'Project ID': projectData.id,
        'Project Name': projectData.coupleName,
        'Client Name': projectData.clientName,
        'Editor Name': projectData.editorName,
        'Status': projectData.status,
        'Priority': projectData.priority,
        'Progress': projectData.progress,
        'Due Date': projectData.deliveryDeadline,
        'Total Amount': projectData.totalValue,
        'Paid Amount': projectData.paidAmount,
        'Remaining Amount': projectData.remainingAmount,
        'Drive Link': projectData.footageLink,
        'Notes': projectData.clientInstructions
      });

    if (projError) {
      console.error('⚠️ Supabase Projects Write Failed:', projError.message);
    }

    // 2. Write to PROJECT OVERVIEW table (Required for Client Dashboard)
    const { error: ovError } = await supabase
      .from('PROJECT OVERVIEW')
      .insert({
        'CLIENT PROJECT ID': projectData.id,
        'CLIENT EMAIL': projectData.clientEmail,
        'CLIENT NAME': projectData.clientName,
        'COUPLE NAME': projectData.coupleName,
        'DUE DATE': projectData.deliveryDeadline,
        'Deliverables': projectData.videoType,
        'DELIVERABLE': projectData.videoType,
        'PAYMENT STATUS': paid > 0 ? 'Partial' : 'Pending',
        'Production Workflow': projectData.status
      });

    if (ovError) {
      console.error('⚠️ Supabase Overview Write Failed:', ovError.message);
    }

    // 3. Create initial Invoices (One for Advance Paid, One for Remaining Pending)
    const advInvoiceId = 'INV-' + Math.floor(Math.random() * 9000 + 1000);
    const remInvoiceId = 'INV-' + Math.floor(Math.random() * 9000 + 1000);
    const today = new Date().toISOString().split('T')[0];

    // 3a. Advance Payment Invoice (Paid)
    const { error: advError } = await supabase
      .from('Invoices')
      .insert({
        'INVOICE_ID': advInvoiceId,
        'PROJECT_ID': projectData.id,
        'DESCRIPTION': `50% Advance Payment for ${projectData.coupleName}`,
        'ISSUE_DATE': today,
        'DUE_DATE': today,
        'AMOUNT': projectData.paidAmount,
        'STATUS': 'Paid',
        'INVOICE LINK': '#'
      });

    // 3b. Remaining Balance Invoice (Pending)
    const { error: remError } = await supabase
      .from('Invoices')
      .insert({
        'INVOICE_ID': remInvoiceId,
        'PROJECT_ID': projectData.id,
        'DESCRIPTION': `Remaining 50% Balance for ${projectData.coupleName}`,
        'ISSUE_DATE': today,
        'DUE_DATE': projectData.deliveryDeadline || today, // Default to deadline
        'AMOUNT': projectData.remainingAmount,
        'STATUS': 'Pending',
        'INVOICE LINK': '#'
      });

    if (advError || remError) {
      console.error('⚠️ Supabase Invoice Write Failed:', advError?.message || remError?.message);
    }

    res.json({ success: true, message: 'Project created successfully', id: projectId });
  } catch (error) {
    console.error('Error creating project:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ── UPDATE PROJECT STATUS ──
app.post('/api/projects/status', async (req, res) => {
  try {
    const { projectId, status } = req.body;

    const { error } = await supabase
      .from('Projects')
      .update({ 'Status': status })
      .eq('Project ID', projectId);

    if (error) throw error;
    res.json({ success: true, message: 'Status updated' });
  } catch (error) {
    console.error('Update status error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ══════════════════════════════════════════
// ── LOCK DATE — EARLY BOOKING SYSTEM ──
// ══════════════════════════════════════════

// GET — Retrieve all lock date bookings
app.get('/api/lock-dates', async (req, res) => {
  try {
    const { data: rows, error } = await supabase
      .from('Lock Date Bookings')
      .select('*');

    if (error) throw error;

    const bookings = rows.map(data => ({
      id: data['Booking ID'] || '',
      videographerName: data['Videographer Name'] || '',
      phone: data['Phone'] || '',
      email: data['Email'] || '',
      shootDate: data['Shoot Date'] || '',
      editingStartDate: data['Editing Start Date'] || '',
      packageType: data['Package Type'] || '',
      originalPrice: Number(data['Original Price']) || 0,
      discount: Number(data['Discount (10%)']) || 0,
      finalPrice: Number(data['Final Price']) || 0,
      status: data['Status'] || 'Confirmed',
      bookedOn: data['Booked On'] || '',
      notes: data['Notes'] || ''
    }));

    res.json({ success: true, data: bookings });
  } catch (error) {
    console.error('Error fetching lock dates:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST — Create a new Lock Date booking
app.post('/api/lock-dates', async (req, res) => {
  try {
    const b = req.body;
    const bookingId = 'LK-' + Date.now().toString(36).toUpperCase();
    const originalPrice = Number(b.originalPrice) || 0;
    const discount = Math.round(originalPrice * 0.10);
    const finalPrice = originalPrice - discount;
    const bookedOn = new Date().toISOString().split('T')[0];

    const bookingData = {
      id: bookingId,
      videographerName: b.videographerName || '',
      phone: b.phone || '',
      email: b.email || '',
      shootDate: b.shootDate || '',
      editingStartDate: b.editingStartDate || '',
      packageType: b.packageType || '',
      originalPrice,
      discount,
      finalPrice,
      status: 'Confirmed',
      bookedOn,
      notes: b.notes || ''
    };

    // 1. Save to Supabase
    const { error } = await supabase
      .from('Lock Date Bookings')
      .insert({
        'Booking ID': bookingData.id,
        'Videographer Name': bookingData.videographerName,
        'Phone': bookingData.phone,
        'Email': bookingData.email,
        'Shoot Date': bookingData.shootDate,
        'Editing Start Date': bookingData.editingStartDate,
        'Package Type': bookingData.packageType,
        'Original Price': bookingData.originalPrice,
        'Discount (10%)': bookingData.discount,
        'Final Price': bookingData.finalPrice,
        'Status': bookingData.status,
        'Booked On': bookingData.bookedOn,
        'Notes': bookingData.notes
      });

    if (error) {
      console.error('⚠️ Supabase Lock Date Failed:', error.message);
    }

    res.json({ success: true, message: 'Date locked successfully!', bookingId });
  } catch (error) {
    console.error('Error locking date:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ── UPDATE INTERNAL NOTE (PIN/UNPIN) ──
app.patch('/api/internal-notes/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const { error } = await supabase
      .from('Internal Notes')
      .update(updates)
      .eq('NOTE_ID', id);

    if (error) throw error;
    res.json({ success: true });
  } catch (error) {
    console.error('Update note error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ── DELETE INTERNAL NOTE ──
app.delete('/api/internal-notes/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { error } = await supabase
      .from('Internal Notes')
      .delete()
      .eq('NOTE_ID', id);

    if (error) throw error;
    res.json({ success: true });
  } catch (error) {
    console.error('Delete note error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ── UPDATE PROJECT OVERVIEW ──
app.patch('/api/overview/:projectId', async (req, res) => {
  try {
    const { projectId } = req.params;
    const updates = req.body;

    const { error } = await supabase
      .from('PROJECT OVERVIEW')
      .update(updates)
      .eq('CLIENT PROJECT ID', projectId);

    if (error) throw error;
    res.json({ success: true });
  } catch (error) {
    console.error('Update overview error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ── DELETE INVOICE ──
app.delete('/api/invoices/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { error } = await supabase
      .from('Invoices')
      .delete()
      .eq('INVOICE_ID', id);

    if (error) throw error;
    res.json({ success: true });
  } catch (error) {
    console.error('Delete invoice error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ── UPDATE INVOICE ──
app.patch('/api/invoices/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const { error } = await supabase
      .from('Invoices')
      .update(updates)
      .eq('INVOICE_ID', id);

    if (error) throw error;
    res.json({ success: true });
  } catch (error) {
    console.error('Update invoice error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ── GET PRODUCTION PROGRESS ──
app.get('/api/production', async (req, res) => {
  try {
    const { editorId, clientEmail } = req.query;
    let query = supabase.from('Production Progress').select('*');

    if (editorId || clientEmail) {
      const { data: projs } = await supabase.from('Projects').select('Project ID')
        .match(editorId ? { assigned_editor_id: editorId } : { clientEmail: clientEmail });
      const ids = (projs || []).map(p => p['Project ID']);
      query = query.in('CLIENT PROJECT ID', ids);
    }

    const { data, error } = await query;

    if (error) throw error;
    res.json({ success: true, data });
  } catch (error) {
    console.error('Error fetching production data:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ── UPDATE PRODUCTION PROGRESS ──
app.patch('/api/production/:projectId', async (req, res) => {
  try {
    const { projectId } = req.params;
    const updates = req.body;

    const { error } = await supabase
      .from('Production Progress')
      .upsert({
        'CLIENT PROJECT ID': projectId,
        ...updates
      }, { onConflict: 'CLIENT PROJECT ID' });

    if (error) throw error;
    res.json({ success: true });
  } catch (error) {
    console.error('Update production error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ── GET FEEDBACK DATA ──
app.get('/api/feedback', async (req, res) => {
  try {
    const { editorId, clientEmail } = req.query;
    let query = supabase.from('FEEDBACK COMMENTS').select('*');

    if (editorId || clientEmail) {
      const { data: projs } = await supabase.from('Projects').select('Project ID')
        .match(editorId ? { assigned_editor_id: editorId } : { clientEmail: clientEmail });
      const ids = (projs || []).map(p => p['Project ID']);
      query = query.in('PROJECT_ID', ids);
    }

    const { data, error } = await query;
    if (error) throw error;
    res.json({ success: true, data });
  } catch (error) {
    console.error('Error fetching feedback:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ── ADD FEEDBACK COMMENT ──
app.post('/api/feedback', async (req, res) => {
  try {
    const { PROJECT_ID, VERSION_ID, CLIENT_ID, COMMENT_TEXT, VIDEO_TIMESTAMP, COMMENT_TYPE, PARENT_ID } = req.body;

    // Fetch version rows to find the video file ID
    const { data: versionRows, error: fetchError } = await supabase
      .from('FEEDBACK COMMENTS')
      .select('*')
      .eq('PROJECT_ID', PROJECT_ID)
      .eq('VERSION_ID', VERSION_ID);

    if (fetchError) throw fetchError;

    // Find the "Project Video Uploaded" row for this version specifically
    const masterRow = versionRows.find(r => (r['COMMENT_TEXT'] || '').startsWith('Project Video Uploaded:'));
    let existingVideoId = masterRow ? (masterRow['Video File ID'] || '') : '';

    // Fallback: If no master row, take the first row of this version that has an ID
    if (!existingVideoId && versionRows.length > 0) {
      const anyVersionRow = versionRows.find(r => r['Video File ID']);
      existingVideoId = anyVersionRow ? anyVersionRow['Video File ID'] : '';
    }

    // Get all comments to find max ID for robust generation
    const { data: allComments, error: idError } = await supabase
      .from('FEEDBACK COMMENTS')
      .select('COMMENT_ID');

    if (idError) throw idError;

    let maxNum = 0;
    (allComments || []).forEach(c => {
      const parts = (c.COMMENT_ID || '').split('-');
      const num = parseInt(parts[parts.length - 1]);
      if (!isNaN(num) && num > maxNum) maxNum = num;
    });

    const nextId = 'COM-' + String(maxNum + 1).padStart(3, '0');
    const now = new Date().toLocaleString('en-GB');

    const { error: insertError } = await supabase
      .from('FEEDBACK COMMENTS')
      .insert({
        COMMENT_ID: nextId,
        PROJECT_ID: PROJECT_ID || '',
        VERSION_ID: VERSION_ID || '',
        CLIENT_ID: CLIENT_ID || '',
        COMMENT_TEXT: COMMENT_TEXT || '',
        VIDEO_TIMESTAMP: VIDEO_TIMESTAMP || '',
        STATUS: 'Open',
        CREATED_AT: now,
        RESOLVED_BY: '',
        RESOLVED_AT: '',
        COMMENT_TYPE: COMMENT_TYPE || 'General',
        'Video File ID': existingVideoId || '',
        PARENT_ID: PARENT_ID || ''
      });

    if (insertError) throw insertError;
    res.json({ success: true });
  } catch (error) {
    console.error('Error adding feedback:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ── RESOLVE FEEDBACK COMMENT ──
app.patch('/api/feedback/:commentId', async (req, res) => {
  try {
    const { commentId } = req.params;
    const { resolvedBy } = req.body;

    const { error } = await supabase
      .from('FEEDBACK COMMENTS')
      .update({
        'STATUS': 'Resolved',
        'RESOLVED_BY': resolvedBy || 'Team',
        'RESOLVED_AT': new Date().toLocaleString('en-GB')
      })
      .eq('COMMENT_ID', commentId);

    if (error) throw error;
    res.json({ success: true });
  } catch (error) {
    console.error('Error resolving feedback:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ── UPLOAD VIDEO TO GOOGLE DRIVE ──
app.post('/api/upload-video/:projectId', upload.single('video'), async (req, res) => {
  try {
    console.log(`DEBUG: Video upload request received for project: ${req.params.projectId}`);
    if (!req.file) return res.status(400).json({ success: false, error: 'No file uploaded' });

    const { projectId } = req.params;
    const { originalname, mimetype, buffer } = req.file;
    const { versionId } = req.body;

    // Import Readable for stream conversion
    const { Readable } = await import('node:stream');
    const stream = Readable.from(buffer);

    console.log(`📤 Uploading video for project ${projectId}: ${originalname}`);

    // Upload to Drive
    const driveResponse = await drive.files.create({
      requestBody: {
        name: `[${projectId}] ${originalname}`,
        mimeType: mimetype,
        parents: process.env.DRIVE_FOLDER_ID ? [process.env.DRIVE_FOLDER_ID] : undefined
      },
      media: { mimeType: mimetype, body: stream },
      fields: 'id, name, webViewLink',
      supportsAllDrives: true // Important for shared folders
    });

    const fileId = driveResponse.data.id;
    console.log(`✅ File uploaded to Drive. ID: ${fileId}`);

    // Make file publicly viewable (anyone with link can view)
    try {
      await drive.permissions.create({
        fileId,
        requestBody: { role: 'reader', type: 'anyone' },
        supportsAllDrives: true
      });
      console.log(`✅ Permissions set to 'anyone' for file: ${fileId}`);
    } catch (permError) {
      console.warn('⚠️ Could not set public permissions:', permError.message);
    }

    // Store file ID against project in the FEEDBACK COMMENTS table
    const { error: insertError } = await supabase
      .from('FEEDBACK COMMENTS')
      .insert({
        'PROJECT_ID': projectId,
        'VERSION_ID': versionId || 'V1',
        'Video File ID': fileId,
        'COMMENT_TEXT': `Project Video Uploaded: ${versionId || 'V1'}`,
        'STATUS': 'System',
        'CREATED_AT': new Date().toLocaleString('en-GB')
      });

    if (insertError) {
      console.error('⚠️ Supabase Feedback Row Creation Failed:', insertError.message);
    }

    res.json({
      success: true,
      fileId,
      embedUrl: `https://drive.google.com/file/d/${fileId}/preview`,
      viewUrl: driveResponse.data.webViewLink
    });
  } catch (error) {
    console.error('Drive upload error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ── GET PROJECT VIDEO FILE ID ──
app.get('/api/project-video/:projectId', async (req, res) => {
  try {
    const { projectId } = req.params;
    const { versionId } = req.query;

    const { data: projectRows, error: fetchError } = await supabase
      .from('FEEDBACK COMMENTS')
      .select('*')
      .eq('PROJECT_ID', projectId);

    if (fetchError) throw fetchError;

    if (projectRows.length === 0) {
      return res.json({ success: true, fileId: null });
    }
    let targetRow = null;

    if (versionId) {
      // Find the row for the SPECIFIC VERSION requested
      targetRow = projectRows.find(r => (r['VERSION_ID'] || '').toString().trim().toUpperCase() === versionId.trim().toUpperCase());
    }

    // Fallback to LATEST if no versionId provided OR if specific version row not found
    if (!targetRow) {
      let maxVersion = -1;
      projectRows.forEach(r => {
        const vId = (r['VERSION_ID'] || 'V1').toString();
        const numericV = parseInt(vId.replace(/\D/g, '')) || 0;

        if (numericV > maxVersion) {
          maxVersion = numericV;
          targetRow = r;
        } else if (numericV === maxVersion && (r['COMMENT_TEXT'] || '').startsWith('Project Video Uploaded:')) {
          targetRow = r;
        }
      });
    }

    const fileId = targetRow ? (targetRow['Video File ID'] || null) : null;
    let isProcessed = false;
    let thumbnail = null;

    if (fileId) {
      try {
        const driveFile = await drive.files.get({
          fileId: fileId,
          fields: 'id, name, thumbnailLink, videoMediaMetadata',
          supportsAllDrives: true
        });
        thumbnail = driveFile.data.thumbnailLink;
        isProcessed = !!(driveFile.data.thumbnailLink || (driveFile.data.videoMediaMetadata && driveFile.data.videoMediaMetadata.width));
      } catch (e) {
        console.warn('Error fetching drive metadata:', e.message);
      }
    }

    res.json({
      success: true,
      fileId,
      isProcessed,
      thumbnail,
      embedUrl: fileId ? `https://drive.google.com/file/d/${fileId}/preview` : null
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ── GET ALL PROJECT VIDEOS (VERSIONS) ──
app.get('/api/project-videos/:projectId', async (req, res) => {
  try {
    const { projectId } = req.params;

    const { data: projectRows, error: fetchError } = await supabase
      .from('FEEDBACK COMMENTS')
      .select('*')
      .eq('PROJECT_ID', projectId);

    if (fetchError) throw fetchError;

    // Extract unique versions
    const versionsMap = {};
    projectRows.forEach(r => {
      const vId = (r['VERSION_ID'] || 'V1').toString().trim();
      const fId = r['Video File ID'];
      const commentText = (r['COMMENT_TEXT'] || '').toString();

      // If we find the official "Project Video Uploaded" row, prioritize its data
      if (fId && commentText.startsWith('Project Video Uploaded:')) {
        versionsMap[vId] = {
          versionId: vId,
          fileId: fId,
          uploadedAt: r['CREATED_AT']
        };
      } else if (fId && !versionsMap[vId]) {
        // Fallback: If we find any row with a File ID for this version, use it
        versionsMap[vId] = {
          versionId: vId,
          fileId: fId,
          uploadedAt: r['CREATED_AT']
        };
      }
    });

    const sortedVersions = Object.values(versionsMap).sort((a, b) => {
      const vA = parseInt(a.versionId.replace(/\D/g, '')) || 0;
      const vB = parseInt(b.versionId.replace(/\D/g, '')) || 0;
      return vA - vB;
    });

    res.json({ success: true, versions: sortedVersions });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// --- VIDEO PROXY FOR NATIVE TIMESTAMP CAPTURE ---
app.get('/api/video-proxy/:fileId', async (req, res) => {
  try {
    const { fileId } = req.params;

    // Use the OAuth2 drive client (initialized at the top)
    const driveClient = drive;

    // Get file metadata
    let metadata;
    try {
      metadata = await driveClient.files.get({
        fileId,
        fields: 'size, mimeType',
        supportsAllDrives: true
      });
    } catch (e) {
      // Fallback for non-shared drive files if needed
      metadata = await driveClient.files.get({ fileId, fields: 'size, mimeType', supportsAllDrives: true });
    }

    const fileSize = parseInt(metadata.data.size);
    const mimeType = metadata.data.mimeType;

    const range = req.headers.range;
    if (range) {
      const parts = range.replace(/bytes=/, "").split("-");
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
      const chunksize = (end - start) + 1;

      let response;
      try {
        response = await driveClient.files.get(
          { fileId, alt: 'media' },
          { responseType: 'stream', headers: { Range: `bytes=${start}-${end}` }, supportsAllDrives: true }
        );
      } catch (e) {
        response = await driveClient.files.get({ fileId, alt: 'media' }, { responseType: 'stream', headers: { Range: `bytes=${start}-${end}` }, supportsAllDrives: true });
      }

      res.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${fileSize}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': chunksize,
        'Content-Type': mimeType,
      });
      response.data.pipe(res);
    } else {
      let response;
      try {
        response = await driveClient.files.get(
          { fileId, alt: 'media' },
          { responseType: 'stream', supportsAllDrives: true }
        );
      } catch (e) {
        response = await driveClient.files.get({ fileId, alt: 'media' }, { responseType: 'stream', supportsAllDrives: true });
      }

      res.writeHead(200, {
        'Content-Length': fileSize,
        'Content-Type': mimeType,
      });
      response.data.pipe(res);
    }
  } catch (error) {
    console.error(`❌ Video Proxy Error [${fileId}]:`, error.message);
    if (error.message.includes('invalid_grant') || error.message.includes('No access, refresh token or API key is set')) {
      console.warn('💡 ACTION REQUIRED: Please re-authenticate at http://localhost:5000/api/auth/google');
    }
    res.status(500).send('Error streaming video. Ensure file is shared or server is authorized.');
  }
});
// ── PROJECT MESSAGING ──

app.get('/api/messages/:projectId', async (req, res) => {
  try {
    const { projectId } = req.params;
    const { data, error } = await supabase
      .from('Project Messages')
      .select('*')
      .eq('PROJECT_ID', projectId)
      .order('CREATED_AT', { ascending: true });

    if (error) throw error;
    res.json({ success: true, data });
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/messages', async (req, res) => {
  try {
    const { projectId, senderName, messageText, timestamp } = req.body;

    const { data, error } = await supabase
      .from('Project Messages')
      .insert({
        MESSAGE_ID: 'MSG-' + Date.now(),
        PROJECT_ID: projectId,
        SENDER_NAME: senderName,
        MESSAGE_TEXT: messageText,
        TIMESTAMP: timestamp
      })
      .select();

    if (error) throw error;
    res.json({ success: true, data: data[0] });
  } catch (error) {
    console.error('Error sending message:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

app.listen(PORT, async () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log('✅ Supabase Connected & Ready');

  // Log table row counts to reassure user about data integrity
  try {
    const tables = [
      'Projects', 'Lock Date Bookings', 'Internal Notes', 'Invoices',
      'FEEDBACK COMMENTS', 'Revision Queue', 'PROJECT OVERVIEW',
      'Files', 'Production Progress', 'CLIENT LOGIN DETAILS',
      'Project Messages', 'Editors', 'pm_management', 'coupons'
    ];

    console.log('📊 Current Data Status:');
    for (const table of tables) {
      const { count, error } = await supabase
        .from(table)
        .select('*', { count: 'exact', head: true });

      if (!error) {
        console.log(`   - ${table}: ${count} rows`);
      } else {
        console.error(`   - ❌ ${table} Error:`, error.message);
      }
    }
  } catch (e) {
    console.warn('⚠️ Could not fetch table counts for log.');
  }
});
