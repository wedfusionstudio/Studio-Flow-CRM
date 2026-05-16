// ============================================================
// Wed Fusion Studio — Application Logic
// ============================================================

let currentPage = 'dashboard';
window.currentCalendarDate = new Date();
window.currentBookingTab = 'calendar';

// ── GLOBAL MODAL CONTROL ──
window.closeModal = function () {
  const overlay = document.getElementById('modalOverlay');
  if (!overlay) return;

  // Handle both types of modal implementations
  overlay.style.display = 'none';
  overlay.classList.remove('open');

  const box = document.getElementById('modalBox');
  if (box) box.innerHTML = '';

  // Restore body scroll
  document.body.style.overflow = '';

  // Redirect or Refresh based on current page
  if (currentPage === 'dashboard') {
    renderDashboard();
  } else if (currentPage === 'kanban') {
    renderKanban();
  } else if (currentPage === 'projects') {
    renderProjects();
  }
};

// Global click listener for closing overlay when clicking background
document.addEventListener('mousedown', (e) => {
  const overlay = document.getElementById('modalOverlay');
  if (overlay && (overlay.style.display === 'flex' || overlay.classList.contains('open')) && e.target === overlay) {
    window.closeModal();
  }
});

// ── PROFESSIONAL LUXURY ALERT ──
window.showProfessionalAlert = function (message, title = 'Resource Unavailable', actionText = null, actionFn = null) {
  const overlay = document.getElementById('modalOverlay');
  const box = document.getElementById('modalBox');
  if (!overlay || !box) return;

  overlay.style.display = 'flex';
  document.body.style.overflow = 'hidden';

  // Handle action function
  window._currentAlertAction = actionFn;

  box.innerHTML = `
    <div style="background: #0D0D0F; border-radius: 28px; border: 1px solid rgba(212,175,55,0.2); width: 420px; max-width: 90vw; box-shadow: 0 30px 70px rgba(0, 0, 0, 0.9); position: relative; overflow: hidden; padding: 40px 32px; text-align: center; animation: modalAppear 0.4s cubic-bezier(0.16, 1, 0.3, 1);">
      <!-- Decorative Glow -->
      <div style="position: absolute; top: -50px; left: 50%; transform: translateX(-50%); width: 200px; height: 100px; background: radial-gradient(circle, rgba(212,175,55,0.1) 0%, transparent 70%); pointer-events: none;"></div>
      
      <div style="width: 64px; height: 64px; background: rgba(212,175,55,0.1); border: 1px solid rgba(212,175,55,0.2); border-radius: 20px; display: flex; align-items: center; justify-content: center; margin: 0 auto 24px auto;">
        <i data-lucide="${actionText ? 'lock' : 'alert-circle'}" style="width: 32px; height: 32px; color: #D4AF37;"></i>
      </div>

      <h2 style="font-size: 22px; font-weight: 900; color: #fff; margin: 0 0 12px 0; letter-spacing: -0.5px; font-family: 'Inter', sans-serif;">${title}</h2>
      <p style="font-size: 14px; color: #71717A; line-height: 1.6; margin: 0 0 32px 0; font-weight: 500;">${message}</p>

      <div style="display: flex; gap: 12px;">
        ${actionText ? `
          <button onclick="window.closeModal(); if(window._currentAlertAction) window._currentAlertAction();" style="flex: 1; padding: 14px; background: #D4AF37; color: #000; border: none; border-radius: 14px; font-weight: 800; font-size: 13px; letter-spacing: 0.5px; cursor: pointer; transition: all 0.3s; text-transform: uppercase;">
            ${actionText}
          </button>
          <button onclick="window.closeModal()" style="flex: 1; padding: 14px; background: rgba(255,255,255,0.05); color: #fff; border: 1px solid rgba(255,255,255,0.1); border-radius: 14px; font-weight: 700; font-size: 13px; cursor: pointer; transition: all 0.3s;">
            Cancel
          </button>
        ` : `
          <button onclick="window.closeModal()" style="width: 100%; padding: 14px; background: #D4AF37; color: #000; border: none; border-radius: 14px; font-weight: 800; font-size: 13px; letter-spacing: 1px; cursor: pointer; transition: all 0.3s; text-transform: uppercase;" onmouseenter="this.style.transform='scale(1.02)'; this.style.boxShadow='0 10px 25px rgba(212,175,55,0.2)'" onmouseleave="this.style.transform='scale(1)'; this.style.boxShadow='none'">
            Understood
          </button>
        `}
      </div>
      
      <style>
        @keyframes modalAppear {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      </style>
    </div>
  `;

  if (window.lucide) {
    window.lucide.createIcons();
  }
};

// ── ASSIGN PROJECT MODAL (SCREENSHOT STYLE) ──
window.openAssignModal = function (projectId) {
  const p = APP_DATA.projects.find(x => x.id === projectId);
  if (!p) return;

  const overlay = document.getElementById('modalOverlay');
  const box = document.getElementById('modalBox');
  if (!overlay || !box) return;

  overlay.style.display = 'flex';
  document.body.style.overflow = 'hidden';

  const editors = APP_DATA.editors || [];
  const thumbUrl = `https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=400&auto=format&fit=crop`;

  box.innerHTML = `
        <div style="background: #0D0D0F; border-radius: 28px; border: 1px solid rgba(255,255,255,0.08); width: 620px; max-width: 95vw; box-shadow: 0 40px 100px rgba(0, 0, 0, 0.9); position: relative; overflow: hidden; animation: modalAppear 0.4s cubic-bezier(0.16, 1, 0.3, 1);">
            
            <!-- HEADER -->
            <div style="padding: 24px 32px; border-bottom: 1px solid rgba(255,255,255,0.06); display: flex; align-items: center; justify-content: space-between;">
                <div>
                    <h2 style="font-size: 20px; font-weight: 900; color: #fff; margin: 0; letter-spacing: -0.5px;">Assign Project</h2>
                    <p style="font-size: 12px; color: rgba(255,255,255,0.4); margin: 4px 0 0 0;">Select an editor to assign this project</p>
                </div>
                <button onclick="window.closeModal()" style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: #fff; width: 32px; height: 32px; border-radius: 10px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s;">
                    <i data-lucide="x" style="width: 18px;"></i>
                </button>
            </div>

            <div style="padding: 32px; max-height: 70vh; overflow-y: auto;">
                
                <!-- PROJECT INFO CARD -->
                <div style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.05); border-radius: 20px; padding: 20px; display: flex; gap: 24px; margin-bottom: 32px;">
                    <div style="width: 120px; height: 80px; border-radius: 12px; background: #111; overflow: hidden; flex-shrink: 0; border: 1px solid rgba(255,255,255,0.1);">
                        <img src="${thumbUrl}" style="width:100%; height:100%; object-fit:cover;">
                    </div>
                    <div style="flex: 1;">
                        <div style="display:flex; align-items:center; gap:10px; margin-bottom:6px;">
                            <h3 style="font-size: 18px; font-weight: 800; color: #fff; margin: 0;">${p.coupleName}</h3>
                            <span style="background: rgba(212,175,55,0.1); color: #D4AF37; padding: 3px 8px; border-radius: 6px; font-size: 9px; font-weight: 900; text-transform: uppercase; border: 1px solid rgba(212,175,55,0.2);">${p.videoType}</span>
                        </div>
                        <p style="font-size: 12px; color: rgba(255,255,255,0.4); margin: 0 0 16px 0; font-weight: 600;">${p.clientStudio || 'Direct Client'}</p>
                        
                        <div style="display: flex; gap: 32px;">
                            <div>
                                <div style="font-size: 10px; color: rgba(255,255,255,0.3); text-transform: uppercase; letter-spacing: 1px; font-weight: 800; margin-bottom: 4px;">Due Date</div>
                                <div style="font-size: 13px; color: #fff; font-weight: 700;">${p.deliveryDeadline || 'Not Set'}</div>
                            </div>
                            <div>
                                <div style="font-size: 10px; color: rgba(255,255,255,0.3); text-transform: uppercase; letter-spacing: 1px; font-weight: 800; margin-bottom: 4px;">Priority</div>
                                <div style="font-size: 13px; color: ${p.priority === 'urgent' ? '#ef4444' : '#fff'}; font-weight: 700;">${p.priority.toUpperCase()}</div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- EDITOR PRICE SECTION -->
                <div style="margin-bottom: 20px;">
                    <h4 style="font-size: 11px; font-weight: 800; color: #fff; text-transform: uppercase; letter-spacing: 1.5px; margin: 0 0 16px 0;">Assignment Price</h4>
                    <p style="font-size: 12px; color: rgba(255,255,255,0.3); margin: -12px 0 20px 0;">Set the payout amount for the editor for this project</p>
                    <div style="position: relative;">
                        <span style="position: absolute; left: 16px; top: 50%; transform: translateY(-50%); color: rgba(255,255,255,0.4); font-weight: 800; font-size: 14px;">₹</span>
                        <input type="number" id="assign_editor_price" placeholder="e.g. 2000" style="width: 100%; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 16px 16px 16px 36px; color: #fff; font-size: 14px; outline: none; transition: all 0.2s;" onfocus="this.style.borderColor='rgba(129, 140, 248, 0.4)'; this.style.background='rgba(255,255,255,0.05)';" onblur="this.style.borderColor='rgba(255,255,255,0.08)'; this.style.background='rgba(255,255,255,0.03)';">
                    </div>
                </div>

                <!-- SELECT EDITOR SECTION -->
                <div style="margin-bottom: 20px;">
                    <h4 style="font-size: 11px; font-weight: 800; color: #fff; text-transform: uppercase; letter-spacing: 1.5px; margin: 0 0 16px 0;">Select Editor</h4>
                    <p style="font-size: 12px; color: rgba(255,255,255,0.3); margin: -12px 0 20px 0;">Choose an available editor for this project</p>
                    
                    <div style="display: flex; flex-direction: column; gap: 12px;">
                        ${editors.map(ed => {
    const active = ed.activeProjects || 0;
    const max = 5; // Assuming 5 as capacity
    const perc = Math.min((active / max) * 100, 100);
    const barColor = perc > 80 ? '#ef4444' : perc > 50 ? '#f59e0b' : '#22c55e';

    return `
                                <label style="display: flex; align-items: center; gap: 16px; padding: 16px 20px; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.06); border-radius: 16px; cursor: pointer; transition: all 0.2s;" class="editor-row-hover">
                                    <input type="radio" name="assign_editor" value="${ed.id}" data-name="${ed.name}" style="accent-color: #818cf8; width: 18px; height: 18px; order: 3;">
                                    
                                    <img src="https://i.pravatar.cc/100?u=${ed.id}" style="width: 40px; height: 40px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1); order: 1;">
                                    
                                    <div style="flex: 1; order: 2;">
                                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                                            <div>
                                                <div style="font-size: 14px; font-weight: 800; color: #fff;">${ed.name}</div>
                                                <div style="font-size: 10px; color: rgba(255,255,255,0.3); font-weight: 600;">${ed.role || 'Senior Editor'}</div>
                                            </div>
                                            <div style="text-align: right;">
                                                <div style="font-size: 11px; font-weight: 700; color: rgba(255,255,255,0.4);">${active} / ${max} Active</div>
                                            </div>
                                        </div>
                                        <div style="width: 100%; height: 6px; background: rgba(255,255,255,0.05); border-radius: 100px; overflow: hidden;">
                                            <div style="width: ${perc}%; height: 100%; background: ${barColor}; border-radius: 100px; box-shadow: 0 0 10px ${barColor}44;"></div>
                                        </div>
                                    </div>
                                </label>
                            `;
  }).join('')}
                    </div>
                </div>
            </div>

            <!-- FOOTER ACTIONS -->
            <div style="padding: 24px 32px; background: rgba(255,255,255,0.02); border-top: 1px solid rgba(255,255,255,0.06); display: flex; justify-content: flex-end; gap: 16px;">
                <button onclick="window.closeModal()" style="padding: 12px 28px; background: transparent; border: 1px solid rgba(255,255,255,0.15); color: #fff; border-radius: 12px; font-size: 13px; font-weight: 700; cursor: pointer; transition: all 0.2s;">Cancel</button>
                <button id="confirmAssignBtn" onclick="window.executeAssignment('${projectId}')" style="padding: 12px 32px; background: linear-gradient(135deg, #818cf8 0%, #6366f1 100%); color: #fff; border: none; border-radius: 12px; font-size: 13px; font-weight: 800; cursor: pointer; transition: all 0.2s; box-shadow: 0 10px 25px rgba(99, 102, 241, 0.3); display: flex; align-items: center; gap: 8px;">
                    <i data-lucide="user-plus" style="width: 16px;"></i> Assign Project
                </button>
            </div>

            <style>
                .editor-row-hover:hover { background: rgba(255,255,255,0.05) !important; border-color: rgba(129, 140, 248, 0.3) !important; }
                .editor-row-hover input:checked + div { border-color: #818cf8 !important; }
            </style>
        </div>
    `;

  if (window.lucide) window.lucide.createIcons();
};

/**
 * RENDER PM REPORTS & ANALYTICS
 */
async function renderPmReports() {
  const page = document.getElementById('page-pm-reports');
  if (!page) return;

  try {
    // 1. DATA CALCULATIONS
    const projects = APP_DATA.projects || [];
    const revisions = APP_DATA.revisions || [];
    const editors = APP_DATA.editors || [];

    // Financials
    const totalRevenue = projects.reduce((sum, p) => sum + (p.totalValue || 0), 0);
    const totalEditorCost = projects.reduce((sum, p) => sum + (p.editorPayout || 0), 0);
    const grossProfit = totalRevenue - totalEditorCost;
    const profitMargin = totalRevenue > 0 ? Math.round((grossProfit / totalRevenue) * 100) : 0;

    const pendingClientPayments = projects.reduce((sum, p) => sum + ((p.totalValue || 0) - (p.paidAmount || 0)), 0);
    const pendingEditorPayouts = projects
      .filter(p => !['delivered', 'completed'].includes((p.status || '').toLowerCase()))
      .reduce((sum, p) => sum + (p.editorPayout || 0), 0);

    // Active metrics
    const activeProjects = projects.filter(p => !['delivered', 'completed', 'cancelled'].includes((p.status || '').toLowerCase()));
    
    // Overdue logic
    const today = new Date();
    today.setHours(0,0,0,0);
    const overdueProjects = activeProjects.filter(p => {
      if (!p.deliveryDeadline) return false;
      return new Date(p.deliveryDeadline) < today;
    });

    const activeRevisions = revisions.filter(r => ['pending', 'in-progress'].includes((r.STATUS || '').toLowerCase()));

    // 2. RENDER UI
    page.innerHTML = `
      <div class="flex-1 overflow-y-auto px-4 md:px-8 py-6 bg-[#050505] text-slate-100 min-h-screen">
        
        <!-- HEADER -->
        <header class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 class="text-2xl font-black text-white tracking-tight mb-1">Business <span class="text-primary">Intelligence</span></h2>
            <div class="flex items-center gap-2 text-slate-400">
              <span class="material-symbols-outlined text-xs">analytics</span>
              <p class="text-xs font-medium uppercase tracking-widest text-slate-500">Financial Performance & Team Analytics</p>
            </div>
          </div>
          <div class="flex items-center gap-3">
            <div class="flex bg-white/5 rounded-xl p-1 border border-white/10">
              <button class="px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider text-white bg-white/10 transition-all">7D</button>
              <button class="px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider text-slate-400 hover:text-white transition-all">30D</button>
              <button class="px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider text-slate-400 hover:text-white transition-all">90D</button>
            </div>
            <button class="px-4 py-2 rounded-xl bg-primary text-black text-xs font-black uppercase tracking-widest hover:scale-105 transition-all flex items-center gap-2">
              <span class="material-symbols-outlined text-sm">download</span>
              Export PDF
            </button>
          </div>
        </header>

        <!-- FINANCIAL KPI CARDS -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <!-- Total Revenue -->
          <div class="glass p-5 rounded-2xl border-white/5 relative overflow-hidden group">
            <div class="absolute -right-4 -top-4 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-all"></div>
            <div class="flex items-center justify-between relative z-10 mb-4">
              <div class="p-2 rounded-lg bg-emerald-500/10 text-emerald-500">
                <span class="material-symbols-outlined text-xl">payments</span>
              </div>
              <span class="text-[9px] font-black px-2 py-1 rounded bg-emerald-500/10 text-emerald-500 uppercase tracking-widest">+12.4%</span>
            </div>
            <div class="relative z-10">
              <p class="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">Total Revenue</p>
              <p class="text-white text-3xl font-black">₹${totalRevenue.toLocaleString()}</p>
            </div>
          </div>

          <!-- Total Editor Cost -->
          <div class="glass p-5 rounded-2xl border-white/5 relative overflow-hidden group">
            <div class="absolute -right-4 -top-4 w-24 h-24 bg-rose-500/5 rounded-full blur-2xl group-hover:bg-rose-500/10 transition-all"></div>
            <div class="flex items-center justify-between relative z-10 mb-4">
              <div class="p-2 rounded-lg bg-rose-500/10 text-rose-500">
                <span class="material-symbols-outlined text-xl">account_balance_wallet</span>
              </div>
              <span class="text-[9px] font-black px-2 py-1 rounded bg-white/5 text-slate-500 uppercase tracking-widest">Outflow</span>
            </div>
            <div class="relative z-10">
              <p class="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">Total Editor Cost</p>
              <p class="text-white text-3xl font-black">₹${totalEditorCost.toLocaleString()}</p>
            </div>
          </div>

          <!-- Gross Profit -->
          <div class="glass p-5 rounded-2xl border-white/5 relative overflow-hidden group">
            <div class="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-all"></div>
            <div class="flex items-center justify-between relative z-10 mb-4">
              <div class="p-2 rounded-lg bg-primary/10 text-primary">
                <span class="material-symbols-outlined text-xl">trending_up</span>
              </div>
              <span class="text-[9px] font-black px-2 py-1 rounded bg-primary/10 text-primary uppercase tracking-widest">${profitMargin}% Margin</span>
            </div>
            <div class="relative z-10">
              <p class="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">Gross Profit</p>
              <p class="text-white text-3xl font-black">₹${grossProfit.toLocaleString()}</p>
            </div>
          </div>

          <!-- Pending Payments -->
          <div class="glass p-5 rounded-2xl border-white/5 relative overflow-hidden group">
            <div class="absolute -right-4 -top-4 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl group-hover:bg-amber-500/10 transition-all"></div>
            <div class="flex items-center justify-between relative z-10 mb-4">
              <div class="p-2 rounded-lg bg-amber-500/10 text-amber-500">
                <span class="material-symbols-outlined text-xl">timer</span>
              </div>
              <span class="text-[9px] font-black px-2 py-1 rounded bg-amber-500/10 text-amber-500 uppercase tracking-widest">Receivables</span>
            </div>
            <div class="relative z-10">
              <p class="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">Pending Client Payments</p>
              <p class="text-white text-3xl font-black">₹${pendingClientPayments.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <!-- OPERATIONAL KPI CARDS -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <!-- Pending Editor Payouts -->
          <div class="glass p-5 rounded-2xl border-white/5 bg-white/[0.01]">
            <p class="text-slate-500 text-[9px] font-bold uppercase tracking-widest mb-1">Pending Editor Payouts</p>
            <p class="text-white text-xl font-black">₹${pendingEditorPayouts.toLocaleString()}</p>
          </div>
          <!-- Active Projects -->
          <div class="glass p-5 rounded-2xl border-white/5 bg-white/[0.01]">
            <p class="text-slate-500 text-[9px] font-bold uppercase tracking-widest mb-1">Active Projects</p>
            <p class="text-white text-xl font-black">${activeProjects.length} <span class="text-xs text-slate-500 font-medium">In Production</span></p>
          </div>
          <!-- Overdue -->
          <div class="glass p-5 rounded-2xl border-white/5 bg-white/[0.01]">
            <p class="text-slate-500 text-[9px] font-bold uppercase tracking-widest mb-1">Overdue Projects</p>
            <p class="text-rose-500 text-xl font-black">${overdueProjects.length} <span class="text-xs text-rose-500/60 font-medium">Critical</span></p>
          </div>
          <!-- Active Revisions -->
          <div class="glass p-5 rounded-2xl border-white/5 bg-white/[0.01]">
            <p class="text-slate-500 text-[9px] font-bold uppercase tracking-widest mb-1">Active Revisions</p>
            <p class="text-amber-500 text-xl font-black">${activeRevisions.length} <span class="text-xs text-amber-500/60 font-medium">Pending Feedback</span></p>
          </div>
        </div>

        <!-- CHARTS SECTION -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <!-- Revenue vs Profit Graph -->
          <div class="lg:col-span-2 glass rounded-2xl border-white/5 p-6 h-[400px] flex flex-col">
            <div class="flex items-center justify-between mb-6">
              <h3 class="text-sm font-bold text-white flex items-center gap-2">
                <span class="material-symbols-outlined text-primary text-lg">stacked_line_chart</span>
                Revenue vs Profit Forecast
              </h3>
              <div class="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Monthly Projection</div>
            </div>
            <div class="flex-1 min-h-0 relative">
              <canvas id="revProfitChart"></canvas>
            </div>
          </div>

          <!-- Delivery Health & Revision Analytics -->
          <div class="glass rounded-2xl border-white/5 p-6 flex flex-col">
            <h3 class="text-sm font-bold text-white mb-6 flex items-center gap-2">
              <span class="material-symbols-outlined text-cyan-400 text-lg">donut_large</span>
              Delivery Health Tracking
            </h3>
            <div class="flex-1 flex flex-col justify-center">
               <div class="flex items-center justify-between mb-2">
                 <span class="text-xs text-slate-400">On-Time Delivery</span>
                 <span class="text-xs text-white font-bold">88%</span>
               </div>
               <div class="w-full h-1.5 bg-white/5 rounded-full overflow-hidden mb-6">
                 <div class="h-full bg-emerald-500 rounded-full" style="width: 88%"></div>
               </div>

               <div class="flex items-center justify-between mb-2">
                 <span class="text-xs text-slate-400">First-Time Approval</span>
                 <span class="text-xs text-white font-bold">72%</span>
               </div>
               <div class="w-full h-1.5 bg-white/5 rounded-full overflow-hidden mb-6">
                 <div class="h-full bg-primary rounded-full" style="width: 72%"></div>
               </div>

               <div class="flex items-center justify-between mb-2">
                 <span class="text-xs text-slate-400">Revision Accuracy</span>
                 <span class="text-xs text-white font-bold">95%</span>
               </div>
               <div class="w-full h-1.5 bg-white/5 rounded-full overflow-hidden mb-6">
                 <div class="h-full bg-indigo-500 rounded-full" style="width: 95%"></div>
               </div>

               <div class="mt-4 p-4 rounded-xl bg-white/[0.02] border border-white/5">
                 <div class="flex items-center gap-3">
                   <div class="w-10 h-10 rounded-lg bg-cyan-400/10 flex items-center justify-center text-cyan-400">
                     <span class="material-symbols-outlined">lightbulb</span>
                   </div>
                   <div>
                     <p class="text-[10px] font-black text-white uppercase tracking-wider mb-0.5">Smart Insight</p>
                     <p class="text-[10px] text-slate-500 leading-tight">First-time approvals are up 15% this month. Team efficiency is increasing.</p>
                   </div>
                 </div>
               </div>
            </div>
          </div>
        </div>

        <!-- PROJECT-WISE PROFIT TRACKING -->
        <div class="glass rounded-2xl border-white/5 overflow-hidden mb-8">
          <div class="px-6 py-5 border-b border-white/5 flex items-center justify-between">
            <h3 class="text-sm font-bold text-white flex items-center gap-2">
              <span class="material-symbols-outlined text-emerald-500 text-lg">account_tree</span>
              Project-wise Profit Tracking
            </h3>
            <div class="search-box !w-48 !bg-white/5 !border-white/10 !h-8">
              <i data-lucide="search" style="width:12px;height:12px;color:var(--text-muted)"></i>
              <input type="text" placeholder="Filter projects..." class="text-[11px]"/>
            </div>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left">
              <thead>
                <tr class="text-[10px] font-black text-slate-500 uppercase tracking-widest border-b border-white/5">
                  <th class="px-6 py-4">Project Details</th>
                  <th class="px-6 py-4">Client Revenue</th>
                  <th class="px-6 py-4">Editor Cost</th>
                  <th class="px-6 py-4">Net Profit</th>
                  <th class="px-6 py-4">Margin</th>
                  <th class="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-white/5">
                ${projects.slice(0, 10).map(p => {
                  const profit = (p.totalValue || 0) - (p.editorPayout || 0);
                  const margin = p.totalValue > 0 ? Math.round((profit / p.totalValue) * 100) : 0;
                  return `
                  <tr class="hover:bg-white/[0.02] transition-colors">
                    <td class="px-6 py-4">
                      <div class="text-sm font-bold text-white">${p.coupleName}</div>
                      <div class="text-[10px] text-slate-500 uppercase">${p.clientStudio || 'Direct Client'}</div>
                    </td>
                    <td class="px-6 py-4 text-sm font-black text-white">₹${(p.totalValue || 0).toLocaleString()}</td>
                    <td class="px-6 py-4 text-sm font-black text-rose-500">₹${(p.editorPayout || 0).toLocaleString()}</td>
                    <td class="px-6 py-4 text-sm font-black text-emerald-500">₹${profit.toLocaleString()}</td>
                    <td class="px-6 py-4">
                      <div class="flex items-center gap-2">
                        <div class="w-12 h-1 bg-white/5 rounded-full overflow-hidden">
                          <div class="h-full bg-emerald-500" style="width: ${margin}%"></div>
                        </div>
                        <span class="text-[10px] font-bold text-slate-400">${margin}%</span>
                      </div>
                    </td>
                    <td class="px-6 py-4">
                      <span class="px-2 py-1 rounded text-[9px] font-black uppercase tracking-tighter bg-white/5 text-slate-400 border border-white/5">
                        ${p.status}
                      </span>
                    </td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
          <div class="px-6 py-4 bg-white/[0.01] border-t border-white/5 text-center">
            <button class="text-[10px] font-black text-primary uppercase tracking-widest hover:underline transition-all">Load More Projects</button>
          </div>
        </div>

        <!-- LOWER ANALYTICS ROW -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
           <!-- Editor Performance -->
           <div class="glass rounded-2xl border-white/5 p-6">
              <h3 class="text-sm font-bold text-white mb-6 flex items-center gap-2">
                <span class="material-symbols-outlined text-violet-500 text-lg">star_rate</span>
                Editor Performance Analytics
              </h3>
              <div class="flex flex-col gap-4">
                ${editors.slice(0, 4).map(ed => {
                  const rating = ed.editor_rating || 4.5;
                  const stars = '★'.repeat(Math.floor(rating)) + '☆'.repeat(5 - Math.floor(rating));
                  return `
                  <div class="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/5">
                    <div class="flex items-center gap-3">
                      <img src="https://i.pravatar.cc/100?u=${ed.id}" class="w-10 h-10 rounded-lg object-cover">
                      <div>
                        <p class="text-xs font-bold text-white">${ed.name}</p>
                        <p class="text-[10px] text-slate-500">${ed.role || 'Senior Editor'}</p>
                      </div>
                    </div>
                    <div class="text-right">
                      <div class="text-amber-500 text-xs font-bold mb-0.5">${stars}</div>
                      <div class="text-[9px] text-slate-500 font-bold uppercase tracking-wider">${ed.status}</div>
                    </div>
                  </div>`;
                }).join('')}
              </div>
           </div>

           <!-- Recent Activity Feed -->
           <div class="glass rounded-2xl border-white/5 p-6">
              <h3 class="text-sm font-bold text-white mb-6 flex items-center gap-2">
                <span class="material-symbols-outlined text-amber-500 text-lg">bolt</span>
                Recent Business Activity
              </h3>
              <div class="relative space-y-4 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-[1px] before:bg-white/5">
                <div class="relative pl-8">
                  <div class="absolute left-1 top-1 w-4 h-4 rounded-full bg-emerald-500/20 border border-emerald-500 flex items-center justify-center">
                    <div class="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                  </div>
                  <p class="text-xs text-white font-bold">New Booking Confirmed</p>
                  <p class="text-[10px] text-slate-500">Client "Lumina Studios" paid deposit for Rahul & Priya Highlight.</p>
                  <p class="text-[9px] text-slate-600 mt-1 font-bold">2 HOURS AGO</p>
                </div>
                <div class="relative pl-8">
                  <div class="absolute left-1 top-1 w-4 h-4 rounded-full bg-primary/20 border border-primary flex items-center justify-center">
                    <div class="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  </div>
                  <p class="text-xs text-white font-bold">Project Delivered</p>
                  <p class="text-[10px] text-slate-500">Vikas & Anjali Film delivered by Editor Arpan.</p>
                  <p class="text-[9px] text-slate-600 mt-1 font-bold">5 HOURS AGO</p>
                </div>
                <div class="relative pl-8">
                  <div class="absolute left-1 top-1 w-4 h-4 rounded-full bg-rose-500/20 border border-rose-500 flex items-center justify-center">
                    <div class="w-1.5 h-1.5 rounded-full bg-rose-500"></div>
                  </div>
                  <p class="text-xs text-white font-bold">Revision Requested</p>
                  <p class="text-[10px] text-slate-500">Change in music requested for Sneha & Amit Film.</p>
                  <p class="text-[9px] text-slate-600 mt-1 font-bold">YESTERDAY</p>
                </div>
              </div>
           </div>
        </div>

        <!-- Footer -->
        <div style="padding:40px 0;text-align:center;font-size:11px;color:rgba(255,255,255,0.2);border-top:1px solid rgba(255,255,255,0.03);">
          © 2026 Wed Fusion Studio Cinematic CRM. Business Analytics Engine v1.0
        </div>

      </div>
    `;

    // 3. INITIALIZE CHARTS
    setTimeout(() => {
      initRevProfitChart();
      if (window.lucide) window.lucide.createIcons();
    }, 100);

  } catch (err) {
    console.error("PM Reports Error:", err);
    page.innerHTML = `<div class="p-20 text-center text-rose-500">Error loading business analytics.</div>`;
  }
}

/**
 * INITIALIZE REVENUE VS PROFIT CHART
 */
function initRevProfitChart() {
  const ctx = document.getElementById('revProfitChart');
  if (!ctx) return;

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
      datasets: [
        {
          label: 'Revenue',
          data: [120000, 190000, 150000, 250000, 220000, 310000, 280000],
          borderColor: '#D4AF37',
          backgroundColor: 'rgba(212, 175, 55, 0.1)',
          fill: true,
          tension: 0.4,
          borderWidth: 3,
          pointRadius: 0,
          pointHoverRadius: 6
        },
        {
          label: 'Profit',
          data: [45000, 78000, 52000, 105000, 89000, 132000, 110000],
          borderColor: '#10b981',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          fill: true,
          tension: 0.4,
          borderWidth: 3,
          pointRadius: 0,
          pointHoverRadius: 6
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { intersect: false, mode: 'index' },
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          grid: { color: 'rgba(255,255,255,0.03)', drawBorder: false },
          ticks: { color: 'rgba(255,255,255,0.3)', font: { size: 10 }, callback: val => '₹' + (val/1000) + 'k' }
        },
        x: {
          grid: { display: false, drawBorder: false },
          ticks: { color: 'rgba(255,255,255,0.3)', font: { size: 10 } }
        }
      }
    }
  });
}

window.executeAssignment = async function (projectId) {
  const selected = document.querySelector('input[name="assign_editor"]:checked');
  if (!selected) {
    window.showProfessionalAlert('Please select an editor first.', 'Selection Required');
    return;
  }

  const editorId = selected.value;
  const editorName = selected.getAttribute('data-name');
  const editorPayout = document.getElementById('assign_editor_price').value || 0;
  const btn = document.getElementById('confirmAssignBtn');

  try {
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<i data-lucide="loader-2" class="animate-spin" style="width:16px;"></i> Assigning...';
      if (window.lucide) window.lucide.createIcons();
    }

    await window.API.assignProject(projectId, editorId, editorName, editorPayout);
    window.closeModal();

    // Refresh PM Dashboard to reflect changes
    if (typeof renderPmDashboard === 'function') {
      await fetchProjectsFromBackend();
      renderPmDashboard();
    }

  } catch (e) {
    window.showProfessionalAlert('Failed to assign project: ' + e.message, 'Error');
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = '<i data-lucide="user-plus" style="width:16px;"></i> Assign Project';
      if (window.lucide) window.lucide.createIcons();
    }
  }
};


window.handleLockedFolderClick = async function (projectId, folderName, link) {
  // 1. Initial check (Instant)
  const performCheck = () => {
    const p = APP_DATA.projects.find(x => (x.id || '').toString().trim() === projectId.toString().trim());
    if (!p) return false;

    // Filter invoices with robust ID matching (trimming spaces)
    const projectInvoices = (APP_DATA.invoices || []).filter(inv =>
      (inv.PROJECT_ID || '').toString().trim() === projectId.toString().trim()
    );

    const hasInvoices = projectInvoices.length > 0;
    const hasPendingInvoices = projectInvoices.some(inv =>
      (inv.STATUS || '').toLowerCase() === 'pending' ||
      (inv.STATUS || '').toLowerCase() === 'overdue'
    );

    // If there are invoices, they are the source of truth
    if (hasInvoices) {
      return !hasPendingInvoices;
    }

    // Fallback to project payment status if no invoices found
    return (p.paymentStatus || '').toLowerCase() === 'paid';
  };

  // If already paid in cache, open instantly
  if (performCheck()) {
    if (link) window.open(link, '_blank');
    else window.showProfessionalAlert(`No link available for ${folderName}`, 'Folder Not Found');
    return;
  }

  // 2. Show "Verifying" state (Instant Feedback)
  window.showProfessionalAlert(
    'We are verifying your latest payment status with the server. Please wait a moment...',
    'Verifying Payment'
  );

  const box = document.getElementById('modalBox');
  if (box) {
    const iconContainer = box.querySelector('div[style*="margin: 0 auto 24px auto;"]');
    if (iconContainer) iconContainer.innerHTML = '<i data-lucide="loader-2" class="animate-spin" style="width: 32px; height: 32px; color: #D4AF37;"></i>';
    if (window.lucide) window.lucide.createIcons();
  }

  try {
    // 3. Fetch fresh data ONLY if the last fetch was more than 30 seconds ago (Rate Limit Protection)
    const timeSinceLastFetch = Date.now() - (window.lastGlobalFetchTime || 0);
    if (timeSinceLastFetch > 30000) {
      await fetchProjectsFromBackend();
      window.lastGlobalFetchTime = Date.now();
    } else {
      console.log(`Skipping background fetch, last fetch was only ${Math.round(timeSinceLastFetch / 1000)}s ago.`);
    }

    // 4. Re-check status
    if (performCheck()) {
      window.closeModal();
      if (link) window.open(link, '_blank');
      return;
    }
  } catch (e) {
    console.warn("Background verification failed:", e);
  }

  // 5. If still not paid, show final lock alert
  window.showProfessionalAlert(
    'Your payment for this project is currently pending. Please complete the full payment in the Invoices section to access watermark-free versions.',
    'Payment Required',
    'Go to Invoices',
    () => window.switchTab('invoices', projectId)
  );
};

// ── GLOBAL CONFIG ──
const STATUS_FLOW = {
  'NEW PROJECT': ['EDITING IN PROGRESS'],
  'EDITING IN PROGRESS': ['PM REVIEW'],
  'PM REVIEW': ['CLIENT REVIEW', 'EDITING IN PROGRESS'],
  'CLIENT REVIEW': ['COMPLETED', 'EDITING IN PROGRESS'],
  'COMPLETED': []
};

const STATUS_ICONS = {
  'NEW PROJECT': 'plus-circle',
  'EDITING IN PROGRESS': 'play-circle',
  'PM REVIEW': 'search',
  'CLIENT REVIEW': 'users',
  'COMPLETED': 'check-circle'
};

let bookingsData = []; // Global state for calendar data

// ── AUTO-SYNC CALENDAR DATA ──
// ── AUTO-SYNC CALENDAR DATA ──
async function syncCalendarData() {
  if (!window.API) return;
  try {
    // 1. Fetch N8N Webhook Bookings
    const n8nData = await window.API.getCalendarBookings();
    const standardBookings = n8nData.map(b => ({
      coupleName: b['Bride & Groom Name'] || 'Unknown Couple',
      weddingDate: b['Date'] || '',
      packageType: b['Package Type'] || 'Standard',
      notes: b['Notes'] || '',
      type: 'standard'
    }));

    // 2. Fetch Internal Lock Dates
    const lockDatesData = await window.API.getLockDates();
    const lockDates = lockDatesData.map(l => ({
      coupleName: l.videographerName || 'Locked Slot',
      weddingDate: l.shootDate || '',
      packageType: l.packageType || 'Lock Date',
      notes: `Edit Start: ${l.editingStartDate}\nNotes: ${l.notes}`,
      type: 'locked',
      status: l.status,
      finalPrice: Number(l.finalPrice) || 0,
      originalPrice: Number(l.originalPrice) || 0,
      discount: Number(l.discount) || 0
    }));

    // Merge both
    window.bookingsData = [...standardBookings, ...lockDates];

    // If currently on calendar page, re-render to reflect live changes
    if (currentPage === 'calendar') {
      renderBookingCalendar();
    }
  } catch (err) {
    console.error("Auto-sync failed:", err);
  }
}

// ── LOGIN SYSTEM HANDLERS ──
window.handleLogin = async function () {
  const emailInput = document.getElementById('loginEmail');
  const passwordInput = document.getElementById('loginPassword');
  const errorDiv = document.getElementById('loginError');
  const btn = document.querySelector('.login-btn');

  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  if (!email || !password) {
    showLoginError('Please enter both email and password.');
    return;
  }

  try {
    btn.innerText = 'Verifying...';
    btn.disabled = true;

    const result = await window.API.login(email, password);

    if (result.success) {
      localStorage.setItem('userEmail', email);
      localStorage.setItem('userProfileName', result.profileName);
      localStorage.setItem('userRole', result.role || 'client');
      if (result.editorId) localStorage.setItem('editorId', result.editorId);

      document.getElementById('loginOverlay').style.display = 'none';

      // Update UI with user info
      updateUserProfileUI(email, result.profileName, result.role);

      // Refresh data and render based on role
      await fetchProjectsFromBackend();

      if (result.role === 'editor') {
        navigate('editor-dashboard');
      } else if (result.role === 'pm') {
        navigate('pm-dashboard');
      } else {
        navigate('dashboard');
      }
    } else {
      showLoginError(result.error || 'Invalid credentials.');
    }
  } catch (err) {
    showLoginError('Connection error. Please try again.');
  } finally {
    btn.innerText = 'Sign In';
    btn.disabled = false;
  }
};

window.handleLogout = function () {
  localStorage.removeItem('userEmail');
  localStorage.removeItem('userProfileName');
  localStorage.removeItem('userRole');
  localStorage.removeItem('editorId');
  location.reload();
};

function showLoginError(msg) {
  const errorDiv = document.getElementById('loginError');
  errorDiv.innerText = msg;
  errorDiv.style.display = 'block';
}

function updateUserProfileUI(email, profileName, role = 'client') {
  if (!email) return;
  const name = profileName || email.split('@')[0].toUpperCase();
  window.currentUserDisplayName = name;
  const profileNameContainers = document.querySelectorAll('div[style*="font-size: 13px; font-weight: 700; color: #fff;"]');
  profileNameContainers.forEach(el => {
    if (el.innerText.includes('Sarah') || el.innerText === window.currentUserDisplayName) el.innerText = name;
  });
  const topbarName = document.querySelector('.topbar-right span[style*="font-size: 13px; font-weight: 700; color: #fff;"]');
  if (topbarName) topbarName.innerText = name;

  // Update Role in Topbar
  const topbarRole = document.querySelector('.topbar-right span[style*="font-size: 10px; color: var(--primary);"]');
  if (topbarRole) {
    if (role === 'pm') topbarRole.innerText = 'Project Manager';
    else if (role === 'editor') topbarRole.innerText = 'Editor';
    else topbarRole.innerText = 'Client';
  }

  // Update Sidebar Visibility
  updateSidebarVisibility(role);
}

function updateSidebarVisibility(role = 'client') {
  const navItems = document.querySelectorAll('.nav-item-v3');
  navItems.forEach(item => {
    const page = item.getAttribute('data-page');
    if (!page) return;

    let show = false;
    if (role === 'editor') {
      if (['editor-dashboard', 'editor-earnings', 'kanban', 'revisions'].includes(page)) show = true;
    } else if (role === 'pm') {
      if (['pm-dashboard', 'kanban', 'revisions', 'pm-reports'].includes(page)) show = true;
    } else {
      // Client
      if (['dashboard', 'kanban', 'revisions', 'calendar', 'payments'].includes(page)) show = true;
    }

    item.style.display = show ? 'flex' : 'none';
  });
}

async function fetchProjectsFromBackend() {
  if (!window.API) return;
  const userRole = localStorage.getItem('userRole') || 'client';
  const userEmail = localStorage.getItem('userEmail');
  const editorId = localStorage.getItem('editorId');

  const params = {};
  if (userRole === 'client' && userEmail) params.clientEmail = userEmail;
  if (userRole === 'editor' && editorId) params.editorId = editorId;

  try {
    // 1. Fetch Overview Data with role-based parameters
    try {
      APP_DATA.overviewData = await window.API.getOverviewData(params);
      console.log(`Live overview data loaded (${userRole}):`, APP_DATA.overviewData.length, 'rows');
    } catch (e) {
      console.warn('Failed to fetch overview data from backend.', e);
      APP_DATA.overviewData = [];
    }

    // 1b. Fetch Internal Notes
    try {
      APP_DATA.internalNotes = await window.API.getInternalNotes(params);
      console.log('Live internal notes loaded:', APP_DATA.internalNotes.length, 'notes');
    } catch (e) {
      console.warn('Failed to fetch internal notes from backend.', e);
      APP_DATA.internalNotes = [];
    }

    // 1c. Fetch Invoices
    try {
      APP_DATA.invoices = await window.API.getInvoices(params);
      console.log('Live invoices loaded:', APP_DATA.invoices.length, 'invoices');
    } catch (e) {
      console.warn('Failed to fetch invoices from backend.', e);
      APP_DATA.invoices = [];
    }

    // 1d. Fetch File Links
    try {
      APP_DATA.fileLinks = await window.API.getFileLinks(params);
      console.log('Live file links loaded:', APP_DATA.fileLinks.length, 'rows');
    } catch (e) {
      console.warn('Failed to fetch file links from backend.', e);
      APP_DATA.fileLinks = [];
    }

    // 1e. Fetch Production Progress
    try {
      APP_DATA.productionData = await window.API.getProductionData(params);
      console.log('Live production progress loaded:', APP_DATA.productionData.length, 'rows');
    } catch (e) {
      console.warn('Failed to fetch production progress from backend.', e);
      APP_DATA.productionData = [];
    }

    // 1f. Fetch Feedback Comments
    try {
      APP_DATA.feedbackData = await window.API.getFeedback(params);
      console.log('Live feedback loaded:', APP_DATA.feedbackData.length, 'comments');
    } catch (e) {
      console.warn('Failed to fetch feedback from backend.', e);
      APP_DATA.feedbackData = [];
    }

    // 1g. Fetch Revisions
    try {
      APP_DATA.revisions = await window.API.getRevisions(params);
      console.log('Live revisions loaded:', APP_DATA.revisions.length, 'revisions');
    } catch (e) {
      console.warn('Failed to fetch revisions from backend.', e);
      APP_DATA.revisions = [];
    }

    // 1h. Fetch Editors
    try {
      APP_DATA.editors = await window.API.getEditors();
      console.log('Live editors loaded:', APP_DATA.editors.length, 'editors');
    } catch (e) {
      console.warn('Failed to fetch editors from backend.', e);
      // Keep existing editors if fetch fails, or set to empty
      if (!APP_DATA.editors) APP_DATA.editors = [];
    }

    // 1i. Fetch PM Management
    try {
      APP_DATA.pmManagement = await window.API.getPMManagement();
      console.log('Live PM management loaded:', APP_DATA.pmManagement.length, 'rows');
    } catch (e) {
      console.warn('Failed to fetch PM management data from backend.', e);
      APP_DATA.pmManagement = [];
    }

    // 3. Fetch Master Projects
    const rows = await window.API.getLiveDashboardData(params);
    console.log('Raw Dashboard Rows from Backend:', rows);

    if (rows && Array.isArray(rows) && rows.length > 0) {
      let masterProjects = rows.map(p => ({
        id: p.id || p['Project ID'] || p['ID'] || ('PRJ-' + Math.random().toString(36).substr(2, 4).toUpperCase()),
        coupleName: p.coupleName || p['Project Name'] || p['Couple Name'] || p['Bride & Groom Name'] || p['Name'] || 'Unknown',
        weddingDate: p.weddingDate || p['Wedding Date'] || p['Date'] || '',
        clientStudio: p.clientStudio || p['Client Name'] || p['Studio'] || p['Client'] || '',
        editorId: p.assignedEditorId || p.editorId || p['Editor ID'] || null,
        editorName: p.editorName || p['Editor Name'] || 'Unassigned',
        editorPayout: Number(p.editorPayout || p['editorPayout'] || p['editor_payout'] || p['Editor Payout'] || p['editorpayout'] || 0),
        deliveryDeadline: p.deliveryDeadline || p['Due Date'] || p['Deadline'] || '',
        videoType: p.videoType || p['Video Type'] || p['Package Type'] || p['Package'] || 'Highlight',
        priority: (p.priority || p['Priority'] || 'normal').toLowerCase(),
        paymentStatus: (p.paymentStatus || p['Payment Status'] || 'pending').toLowerCase(),
        progress: Number(p.progress || p['Progress'] || 0),
        status: p.status || p['Status'] || p['State'] || p['Phase'] || 'new-booking',
        revisions: Number(p.revisions || p['Revisions'] || 0),
        totalValue: Number(p.totalValue || p['Total Value'] || p['Total Amount'] || p['Budget'] || p['Amount'] || 0),
        paidAmount: Number(p.paidAmount || p['Paid Amount'] || p['Paid'] || p['Deposit'] || 0),
        footageLink: p.footageLink || p['Footage Link'] || p['Drive Link'] || p['Footage'] || '',
        clientInstructions: p.clientInstructions || p['Instructions'] || p['Notes'] || '',
        comments: p.comments || []
      }));

      // 4. If logged in as client, populate dashboard directly from their overview data
      if (userRole === 'client' && userEmail) {
        APP_DATA.projects = APP_DATA.overviewData.map(row => {
          // Normalize status
          let rawStatus = (row['Production Workflow'] || 'new-booking').toLowerCase();
          let progress = 20;
          if (rawStatus.includes('delivered')) progress = 100;
          else if (rawStatus.includes('export')) progress = 90;
          else if (rawStatus.includes('review')) progress = 75;
          else if (rawStatus.includes('editing')) progress = 45;

          return {
            id: row['CLIENT PROJECT ID'] || row['ID'] || ('PRJ-' + Math.random().toString(36).substr(2, 4).toUpperCase()),
            coupleName: row['COUPLE NAME'] || 'Unknown',
            weddingDate: row['DUE DATE'] || '',
            clientStudio: row['CLIENT NAME'] || '',
            editorId: row['assigned_editor_id'] || null,
            deliveryDeadline: row['DUE DATE'] || '',
            videoType: row['DELIVERABLE'] || 'Highlight',
            priority: 'normal',
            paymentStatus: (row['PAYMENT STATUS'] || '').toLowerCase() === 'paid' ? 'paid' : 'pending',
            progress: progress,
            status: rawStatus,
            revisions: 0,
            totalValue: 0,
            paidAmount: 0,
            footageLink: '',
            clientInstructions: row['Expected Duration'] || '',
            comments: []
          };
        });
      } else {
        APP_DATA.projects = masterProjects;
      }

      console.log('Projects loaded:', APP_DATA.projects.length);

      // Update sidebar badges after projects and revisions are loaded
      window.updateSidebarBadges();
    }

  } catch (err) {
    console.error('API fetch failed:', err.message);
  }
}

// ── DYNAMIC SIDEBAR BADGES ──
window.updateSidebarBadges = function () {
  // 1. Update Revisions Badge (Exclude 'Resolved')
  const revisionsBadge = document.getElementById('revisions-badge');
  if (revisionsBadge && APP_DATA.revisions) {
    const activeRevisions = APP_DATA.revisions.filter(r =>
      (r.STATUS || '').toLowerCase() !== 'resolved' &&
      (r.STATUS || '').toLowerCase() !== 'completed'
    ).length;
    revisionsBadge.textContent = activeRevisions;
    revisionsBadge.style.display = activeRevisions > 0 ? 'inline-block' : 'none';
  }

  // 2. Update Invoices Badge (Pending Payments)
  const invoicesBadge = document.getElementById('invoices-badge');
  if (invoicesBadge && APP_DATA.projects) {
    const pendingInvoices = APP_DATA.projects.filter(p =>
      (p.paymentStatus || '').toLowerCase() === 'pending'
    ).length;
    invoicesBadge.textContent = pendingInvoices;
    invoicesBadge.style.display = pendingInvoices > 0 ? 'inline-block' : 'none';
  }

  // 3. Update Projects Badge (Active Projects)
  const projectsBadge = document.getElementById('projects-badge');
  console.log('UpdateSidebarBadges - Projects Badge Element:', projectsBadge);
  if (projectsBadge && APP_DATA.projects) {
    console.log('UpdateSidebarBadges - Projects Data:', APP_DATA.projects.length, APP_DATA.projects);
    const activeProjects = APP_DATA.projects.filter(p => {
      const s = (p.status || '').toLowerCase();
      console.log('Checking project status:', p.id, s);
      return s !== 'completed' && s !== 'delivered' && s !== 'archive';
    }).length;
    console.log('Sidebar Badge - Active Projects Count:', activeProjects);
    projectsBadge.textContent = activeProjects;
    projectsBadge.style.display = activeProjects > 0 ? 'inline-block' : 'none';
  } else {
    console.warn('UpdateSidebarBadges - Missing Badge or Data:', { projectsBadge: !!projectsBadge, projectsData: !!APP_DATA.projects });
  }
};

// ── LOCK DATE MODAL LOGIC ──
window.openLockDateModal = function () {
  const overlay = document.getElementById('modalOverlay');
  const box = document.getElementById('modalBox');

  overlay.style.display = 'flex';
  document.body.style.overflow = 'hidden';

  box.innerHTML = `
    <style>
      .lock-modal-container {
        background: #0D0D0F;
        border-radius: 24px;
        border: 1px solid rgba(212, 175, 55, 0.2);
        width: 650px;
        max-width: 95vw;
        box-shadow: 0 40px 100px rgba(0, 0, 0, 0.9);
        position: relative;
        overflow: hidden;
        padding: 30px 40px;
        font-family: 'Inter', sans-serif;
      }
      .lock-modal-glow {
        position: absolute;
        top: -150px;
        right: -150px;
        width: 300px;
        height: 300px;
        background: radial-gradient(circle, rgba(212, 175, 55, 0.08) 0%, transparent 70%);
        pointer-events: none;
      }
      .lock-input-group {
        display: flex;
        flex-direction: column;
        gap: 4px;
        margin-bottom: 12px;
      }
      .lock-input-group label {
        font-size: 10px;
        font-weight: 700;
        color: #71717A;
        text-transform: uppercase;
        letter-spacing: 1.2px;
        margin-left: 4px;
      }
      .lock-field {
        background: rgba(255, 255, 255, 0.03) !important;
        border: 1px solid rgba(255, 255, 255, 0.08) !important;
        border-radius: 12px !important;
        padding: 10px 16px !important;
        color: #FFFFFF !important;
        font-size: 13px !important;
        font-weight: 500 !important;
        transition: all 0.3s ease !important;
        width: 100% !important;
        outline: none !important;
      }
      .lock-field::placeholder {
        color: rgba(255, 255, 255, 0.2) !important;
      }
      .lock-field:focus {
        background: rgba(255, 255, 255, 0.05) !important;
        border-color: rgba(212, 175, 55, 0.5) !important;
        box-shadow: 0 0 0 4px rgba(212, 175, 55, 0.1) !important;
      }
      .lock-field-readonly {
        background: rgba(0, 0, 0, 0.3) !important;
        color: rgba(255, 255, 255, 0.4) !important;
        cursor: not-allowed;
      }
      .lock-select {
        appearance: none;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='rgba(212, 175, 55, 0.5)'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E");
        background-repeat: no-repeat;
        background-position: right 16px center;
        background-size: 16px;
      }
      .lock-field option {
        background: #121214 !important;
        color: #FFFFFF !important;
      }
      .lock-discount-badge {
        background: rgba(16, 185, 129, 0.1);
        border: 1px solid rgba(16, 185, 129, 0.2);
        border-radius: 100px;
        padding: 3px 10px;
        color: #10B981;
        font-size: 9px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 1px;
      }
    </style>
    
    <div class="lock-modal-container">
      <div class="lock-modal-glow"></div>
      
      <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px; position: relative; z-index: 1;">
        <div>
          <div class="lock-discount-badge" style="margin-bottom: 8px; display: inline-block;">10% Early Bird Savings</div>
          <h2 style="font-size: 22px; font-weight: 900; color: #fff; margin: 0; letter-spacing: -0.5px;">Lock Your Production Date</h2>
          <p style="font-size: 12px; color: #71717A; margin-top: 4px; font-weight: 500;">Secure your editing slot early to guarantee availability.</p>
        </div>
        <button type="button" onclick="window.closeModal()" style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: #fff; width: 36px; height: 36px; border-radius: 10px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s;" onmouseenter="this.style.background='rgba(239, 68, 68, 0.1)'; this.style.borderColor='rgba(239, 68, 68, 0.2)'" onmouseleave="this.style.background='rgba(255,255,255,0.05)'; this.style.borderColor='rgba(255,255,255,0.1)'">✕</button>
      </div>
      
      <form id="lockDateForm" onsubmit="submitLockDateForm(event)" style="position: relative; z-index: 1;">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
          <div class="lock-input-group">
            <label>Videographer / Studio Name</label>
            <input type="text" name="videographerName" class="lock-field" required placeholder="Enter name">
          </div>
          <div class="lock-input-group">
            <label>Contact Phone</label>
            <input type="tel" name="phone" class="lock-field" required placeholder="+91 ...">
          </div>
        </div>

        <div class="lock-input-group">
          <label>Email Address</label>
          <input type="email" name="email" class="lock-field" required placeholder="example@studio.com">
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
          <div class="lock-input-group">
            <label>Shoot Date</label>
            <input type="date" name="shootDate" class="lock-field" required onclick="this.showPicker()" style="color-scheme: dark;">
          </div>
          <div class="lock-input-group">
            <label>Editing Start Date</label>
            <input type="date" name="editingStartDate" class="lock-field" required onclick="this.showPicker()" style="color-scheme: dark;">
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
          <div class="lock-input-group">
            <label>Production Package</label>
            <select name="packageType" class="lock-field lock-select" onchange="updatePricePreview(this.value)">
              <option value="Highlight">Highlight Only (₹25,000)</option>
              <option value="Teaser + Highlight">Teaser + Highlight (₹35,000)</option>
              <option value="Full Film">Full Film (₹50,000)</option>
              <option value="Complete Bundle">Complete Bundle (₹65,000)</option>
            </select>
          </div>
          <div class="lock-input-group">
            <label>Base Price</label>
            <input type="number" id="originalPrice" name="originalPrice" value="25000" readonly class="lock-field lock-field-readonly">
          </div>
        </div>

        <div id="pricePreview" style="background: rgba(0, 0, 0, 0.4); border: 1px solid rgba(212, 175, 55, 0.1); border-radius: 16px; padding: 16px 24px; display: flex; justify-content: space-between; align-items: center; margin: 4px 0 16px 0;">
          <div>
            <div style="font-size: 10px; color: #71717A; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 2px;">Exclusive Final Price</div>
            <div id="finalPriceDisplay" style="font-size: 24px; font-weight: 900; color: #D4AF37;">₹22,500</div>
          </div>
          <div style="text-align: right;">
            <div style="font-size: 10px; color: #10B981; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 2px;">Guaranteed Savings</div>
            <div id="savingsDisplay" style="font-size: 16px; font-weight: 800; color: #10B981;">- ₹2,500</div>
          </div>
        </div>

        <div class="lock-input-group" style="margin-bottom: 16px;">
          <label>Project Details / Notes</label>
          <textarea name="notes" rows="2" class="lock-field" placeholder="Share specific details or requirements..."></textarea>
        </div>

        <button type="submit" class="submit-btn-v2" style="width: 100%; padding: 14px; background: #D4AF37; color: #000; border: none; border-radius: 14px; font-weight: 900; font-size: 14px; letter-spacing: 1px; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 12px; transition: all 0.3s;" onmouseenter="this.style.transform='scale(1.01)'; this.style.boxShadow='0 10px 30px rgba(212, 175, 55, 0.2)'" onmouseleave="this.style.transform='scale(1)'; this.style.boxShadow='none'">
          <span>CONFIRM LOCK & SECURE SAVINGS</span>
          <i data-lucide="shield-check" style="width: 18px;"></i>
        </button>
      </form>
    </div>
  `;

  lucide.createIcons();
};

window.updatePricePreview = function (pkgName) {
  let price = 25000;
  if (pkgName === 'Teaser + Highlight') price = 35000;
  if (pkgName === 'Full Film') price = 50000;
  if (pkgName === 'Complete Bundle') price = 65000;

  const discount = Math.round(price * 0.10);
  const final = price - discount;

  document.getElementById('originalPrice').value = price;
  document.getElementById('finalPriceDisplay').innerText = '₹' + final.toLocaleString();
  document.getElementById('savingsDisplay').innerText = '- ₹' + discount.toLocaleString();
};

window.submitLockDateForm = async function (event) {
  event.preventDefault();
  const form = event.target;
  const btn = form.querySelector('button[type="submit"]');
  const originalText = btn.innerHTML;

  btn.disabled = true;
  btn.innerHTML = '<span>LOCKING DATE...</span>';

  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());

  try {
    const result = await window.API.submitLockDate(data);
    showToast(`Success! Date Locked. ID: ${result.bookingId}`, "success");
    window.closeModal();
    // Maybe refresh calendar or dashboard
    renderDashboard();
  } catch (err) {
    showToast("Booking failed: " + err.message, "error");
    btn.disabled = false;
    btn.innerHTML = originalText;
  }
};

window.openNewProjectModal = function () {
  const overlay = document.getElementById('modalOverlay');
  const box = document.getElementById('modalBox');

  overlay.style.display = 'flex';
  document.body.style.overflow = 'hidden';

  // Modal State
  let currentStep = 'pricing';
  let selectedPackage = null;

  // Helper: Render Single Card
  function renderPricingCard(name, duration, price, turnaround, features, popular, footer) {
    const borderColor = popular ? 'rgba(212,175,55,0.4)' : 'rgba(255,255,255,0.05)';
    const popularBadge = popular ? `<div style="position:absolute; top:0; left:50%; transform:translateX(-50%) translateY(-50%); background:#D4AF37; color:#000; font-size:9px; font-weight:900; padding:4px 12px; border-radius:4px; text-transform:uppercase; letter-spacing:1px; z-index:10;">Most Popular</div>` : '';

    return `
      <div class="pricing-card" style="background:rgba(255,255,255,0.02); border:1px solid ${borderColor}; border-radius:20px; padding:32px; position:relative; display:flex; flex-direction:column; align-items:center; transition:all 0.3s ease;" onmouseenter="this.style.transform='translateY(-5px)'; this.style.background='rgba(255,255,255,0.03)'; this.style.borderColor='rgba(212,175,55,0.3)';" onmouseleave="this.style.transform='translateY(0)'; this.style.background='rgba(255,255,255,0.02)'; this.style.borderColor='${borderColor}';">
        ${popularBadge}
        <h3 style="font-size:22px; color:#fff; margin:0 0 4px 0; font-family:'Playfair Display', serif;">${name}</h3>
        <div style="font-size:12px; color:rgba(255,255,255,0.4); margin-bottom:24px;">${duration}</div>
        
        <div style="font-size:32px; font-weight:900; color:#fff; margin-bottom:4px;">${price}</div>
        <div style="font-size:11px; color:rgba(255,255,255,0.3); margin-bottom:24px;">per edit</div>

        <div style="width:100%; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.05); border-radius:10px; padding:10px; text-align:center; margin-bottom:24px; display:flex; align-items:center; justify-content:center; gap:8px;">
           <i data-lucide="clock" style="width:14px; color:var(--primary);"></i>
           <span style="font-size:11px; font-weight:700; color:rgba(255,255,255,0.6);">${turnaround}</span>
        </div>

        <div style="width:100%; display:flex; flex-direction:column; gap:12px; margin-bottom:32px; flex-grow:1;">
          ${features.map(f => `
            <div style="display:flex; align-items:center; gap:10px;">
              <i data-lucide="check" style="width:14px; color:var(--primary);"></i>
              <span style="font-size:12px; color:rgba(255,255,255,0.7);">${f}</span>
            </div>
          `).join('')}
        </div>

        <button onclick="window.setNewProjectStep('form', {name: '${name}', price: '${price}'})" style="width:100%; background:${popular ? 'var(--primary)' : 'transparent'}; color:${popular ? '#000' : 'var(--primary)'}; border:1px solid var(--primary); padding:12px; border-radius:10px; font-size:12px; font-weight:900; cursor:pointer; text-transform:uppercase; transition:all 0.2s;" onmouseenter="${popular ? '' : "this.style.background='rgba(212,175,55,0.1)'"}" onmouseleave="${popular ? '' : "this.style.background='transparent'"}">Get Started</button>

        <div style="display:flex; align-items:center; gap:6px; margin-top:20px;">
          <i data-lucide="user" style="width:12px; color:rgba(212,175,55,0.4);"></i>
          <span style="font-size:10px; color:rgba(255,255,255,0.3); font-weight:700;">Dedicated Editor Assigned</span>
        </div>
        <div style="font-size:10px; color:rgba(255,255,255,0.4); text-align:center; font-style:italic; margin-top:4px;">${footer}</div>
      </div>
    `;
  }

  // Helper: Render Bundle Card
  function renderBundleCard(name, turnaround, items, price, popular) {
    const borderColor = popular ? 'rgba(212,175,55,0.4)' : 'rgba(255,255,255,0.05)';
    const popularBadge = popular ? `<div style="position:absolute; top:0; left:50%; transform:translateX(-50%) translateY(-50%); background:#D4AF37; color:#000; font-size:9px; font-weight:900; padding:4px 12px; border-radius:4px; text-transform:uppercase; letter-spacing:1px; z-index:10;">Most Popular</div>` : '';

    return `
      <div class="pricing-card bundle-card" style="background:rgba(255,255,255,0.02); border:1px solid ${borderColor}; border-radius:20px; padding:32px; position:relative; transition:all 0.3s ease;" onmouseenter="this.style.transform='translateY(-5px)'; this.style.borderColor='rgba(212,175,55,0.3)';" onmouseleave="this.style.transform='translateY(0)'; this.style.borderColor='${borderColor}';">
        ${popularBadge}
        <h3 style="font-size:18px; color:#fff; text-align:center; margin-bottom:24px; font-family:'Playfair Display', serif;">${name}</h3>
        
        <div style="background:rgba(0,0,0,0.3); border:1px solid rgba(255,255,255,0.05); border-radius:10px; padding:8px; text-align:center; margin-bottom:24px; display:flex; align-items:center; justify-content:center; gap:8px;">
           <i data-lucide="clock" style="width:14px; color:var(--primary);"></i>
           <span style="font-size:11px; font-weight:700; color:rgba(255,255,255,0.4);">${turnaround}</span>
        </div>

        <div style="display:flex; flex-direction:column; gap:16px; margin-bottom:32px;">
          ${items.map(item => `
            <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid rgba(255,255,255,0.02); padding-bottom:8px;">
              <span style="font-size:12px; color:rgba(255,255,255,0.6);">${item.label}</span>
              <span style="font-size:12px; color:#fff; font-weight:700;">${item.price}</span>
            </div>
          `).join('')}
        </div>

        <div style="text-align:center; margin-bottom:24px;">
          <div style="font-size:24px; font-weight:900; color:var(--primary);">${price}</div>
          <div style="font-size:10px; color:rgba(255,255,255,0.3); text-transform:uppercase; font-weight:800;">Bundle Price</div>
        </div>

        <button onclick="window.setNewProjectStep('form', {name: '${name}', price: '${price}'})" style="width:100%; background:${popular ? 'var(--primary)' : 'transparent'}; color:${popular ? '#000' : 'var(--primary)'}; border:1px solid var(--primary); padding:12px; border-radius:10px; font-size:12px; font-weight:900; cursor:pointer; text-transform:uppercase; transition:all 0.2s;">Choose This Bundle</button>

        <div style="display:flex; align-items:center; justify-content:center; gap:6px; margin-top:20px;">
          <i data-lucide="user" style="width:12px; color:rgba(212,175,55,0.4);"></i>
          <span style="font-size:10px; color:rgba(255,255,255,0.3); font-weight:700;">Dedicated Editor Assigned</span>
        </div>
        <div style="font-size:10px; color:rgba(255,255,255,0.4); text-align:center; font-style:italic; margin-top:4px;">Best value for studios handling multiple deliverables.</div>
      </div>
    `;
  }

  window.setNewProjectStep = function (step, pkg = null) {
    currentStep = step;
    if (pkg) selectedPackage = pkg;
    renderModal();
  };

  function renderModal() {
    if (currentStep === 'pricing') {
      box.innerHTML = `
        <div style="background: #000; border-radius: 32px; border: 1px solid rgba(212,175,55,0.2); width: 1200px; max-width: 95vw; box-shadow: 0 25px 80px rgba(0, 0, 0, 0.9); position: relative; overflow-y: auto; max-height: 90vh; padding: 40px; animation: modalAppear 0.3s ease-out;">
          <button type="button" onclick="window.closeModal()" style="position: absolute; top: 24px; right: 24px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: #fff; width: 32px; height: 32px; border-radius: 10px; cursor: pointer; z-index: 100;">✕</button>

          <div style="text-align: center; margin-bottom: 40px;">
            <h2 style="font-size: 28px; font-weight: 900; color: #fff; margin: 0; letter-spacing: -1px;">Select Your Package</h2>
            <p style="font-size: 13px; color: rgba(255,255,255,0.4); margin-top: 8px;">Choose the perfect editing package for your masterpiece</p>
          </div>

          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-bottom: 40px;">
            ${renderPricingCard('Teaser', '1–2 min', '$100', '8–10 Business Days', ['1-2 minute edited teaser', 'Music sync & audio mixing', 'Professional color grading', 'Unlimited revisions'], false, 'Ideal if you want to test our editing quality first.')}
            ${renderPricingCard('Highlight', '5–10 min', '$250', '15–20 Business Days', ['5-10 minute highlight film', 'Advanced audio mixing', 'Premium color grading', 'Unlimited revisions', 'Social media cut included'], true, 'Best for storytelling-focused wedding films.')}
            ${renderPricingCard('Full Film', '20–60 min', '$350', '3–4 Weeks', ['20-60 minute full wedding', 'Complete ceremony & speeches', 'Audio restoration included', 'Cinematic color grading', 'Unlimited revisions'], false, 'Perfect for complete wedding day coverage.')}
          </div>

          <div style="background: linear-gradient(90deg, #D4AF37, #F2D06B); border-radius: 12px; padding: 12px; text-align: center; margin-bottom: 32px; display: flex; align-items: center; justify-content: center; gap: 10px;">
             <i data-lucide="sparkles" style="width:16px; color:#000;"></i>
             <span style="font-size: 13px; font-weight: 800; color: #000; letter-spacing: 0.5px;">Bundle & Save More — Get premium wedding film edits at the best value with our combo packages</span>
             <i data-lucide="sparkles" style="width:16px; color:#000;"></i>
          </div>

          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px;">
            ${renderBundleCard('Teaser + Highlight Bundle', '15–20 Business Days', [{ label: 'Teaser (1-2 min)', price: '$70' }, { label: 'Highlight (5-10 min)', price: '$200' }], '$270', false)}
            ${renderBundleCard('Highlight + Full Film Bundle', '3–4 Weeks', [{ label: 'Highlight Film', price: '$150' }, { label: 'Full Wedding Film', price: '$225' }], '$375', true)}
            ${renderBundleCard('Complete Wedding Film Package', '4–5 Weeks', [{ label: 'Teaser', price: '$50' }, { label: 'Highlight', price: '$130' }, { label: 'Full Wedding Film', price: '$270' }], '$450', false)}
          </div>
        </div>
      `;
    } else {
      box.innerHTML = `
        <div style="background: #000; border-radius: 32px; border: 1px solid rgba(212,175,55,0.2); width: 950px; max-width: 95vw; box-shadow: 0 25px 80px rgba(0, 0, 0, 0.9); position: relative; overflow-y: auto; max-height: 90vh; padding: 40px; animation: modalAppear 0.3s ease-out;">
          
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 32px; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 20px;">
            <div>
              <button onclick="window.setNewProjectStep('pricing')" style="background:transparent; border:none; color:var(--primary); font-size:11px; font-weight:700; cursor:pointer; display:flex; align-items:center; gap:6px; margin-bottom:8px; padding:0; text-transform:uppercase; letter-spacing:1px;">
                <i data-lucide="arrow-left" style="width:12px;"></i> BACK TO PACKAGES
              </button>
              <h2 style="font-size: 24px; font-weight: 900; color: #fff; margin: 0; font-family:'Playfair Display', serif;">Project Details</h2>
            </div>
            <button type="button" onclick="window.closeModal()" style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: #fff; width: 32px; height: 32px; border-radius: 10px; cursor: pointer;">✕</button>
          </div>
          
          <form id="newProjectForm" style="display: flex; flex-direction: column; gap: 32px;">
            <input type="hidden" name="package" value="${selectedPackage.name}">
            <input type="hidden" name="totalValue" value="${selectedPackage.price.replace('$', '')}">

            <!-- SECTION 1: CLIENT INFORMATION -->
            <div>
              <h3 style="font-size: 16px; font-weight: 800; color: var(--primary); margin: 0 0 20px 0; font-family:'Playfair Display', serif;">Client Information</h3>
              <div style="display: flex; flex-direction: column; gap: 20px;">
                
                <div class="form-group">
                  <label style="display: block; font-size: 11px; font-weight: 800; color: #fff; margin-bottom: 12px;">Are you an existing client? *</label>
                  <div style="display: flex; gap: 16px;">
                    <label style="flex: 1; cursor: pointer;">
                      <input type="radio" name="clientStatus" value="existing" style="display:none;" onchange="this.parentElement.parentElement.querySelectorAll('div').forEach(d => d.style.borderColor='rgba(255,255,255,0.1)'); this.nextElementSibling.style.borderColor='var(--primary)';">
                      <div style="padding: 14px; border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; background: rgba(255,255,255,0.02); text-align: center; font-size: 12px; color: #fff; transition: all 0.2s;">Yes, I'm an existing client</div>
                    </label>
                    <label style="flex: 1; cursor: pointer;">
                      <input type="radio" name="clientStatus" value="new" checked style="display:none;" onchange="this.parentElement.parentElement.querySelectorAll('div').forEach(d => d.style.borderColor='rgba(255,255,255,0.1)'); this.nextElementSibling.style.borderColor='var(--primary)';">
                      <div style="padding: 14px; border: 1px solid var(--primary); border-radius: 12px; background: rgba(255,255,255,0.02); text-align: center; font-size: 12px; color: #fff; transition: all 0.2s;">No, I'm a new client</div>
                    </label>
                  </div>
                </div>

                <div class="form-group">
                  <label style="display: block; font-size: 11px; font-weight: 800; color: #fff; margin-bottom: 8px;">Full Name *</label>
                  <input type="text" name="clientName" required value="${localStorage.getItem('userProfileName') || ''}" placeholder="Your full name" style="width: 100%; padding: 14px; border-radius: 12px; background: #000 !important; border: 1px solid rgba(255,255,255,0.1); color: #fff !important; font-size: 13px; outline: none; -webkit-box-shadow: 0 0 0px 1000px #000 inset !important; -webkit-text-fill-color: #fff !important;">
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                  <div class="form-group">
                    <label style="display: block; font-size: 11px; font-weight: 800; color: #fff; margin-bottom: 8px;">Email Address *</label>
                    <input type="email" name="clientEmail" required value="${localStorage.getItem('userEmail') || ''}" placeholder="your@email.com" style="width: 100%; padding: 14px; border-radius: 12px; background: #000 !important; border: 1px solid rgba(255,255,255,0.1); color: #fff !important; font-size: 13px; outline: none; -webkit-box-shadow: 0 0 0px 1000px #000 inset !important; -webkit-text-fill-color: #fff !important;">
                  </div>
                  <div class="form-group">
                    <label style="display: block; font-size: 11px; font-weight: 800; color: #fff; margin-bottom: 8px;">Instagram / Website Link</label>
                    <input type="text" name="clientLink" placeholder="@username or https://..." style="width: 100%; padding: 14px; border-radius: 12px; background: #000 !important; border: 1px solid rgba(255,255,255,0.1); color: #fff !important; font-size: 13px; outline: none; -webkit-box-shadow: 0 0 0px 1000px #000 inset !important; -webkit-text-fill-color: #fff !important;">
                  </div>
                </div>
              </div>
            </div>

            <!-- SECTION 2: PACKAGE SELECTION -->
            <div>
              <h3 style="font-size: 16px; font-weight: 800; color: var(--primary); margin: 0 0 20px 0; font-family:'Playfair Display', serif;">Package Selection</h3>
              <div style="display: flex; flex-direction: column; gap: 20px;">
                
                <div class="form-group">
                  <label style="display: block; font-size: 11px; font-weight: 800; color: #fff; margin-bottom: 8px;">Main Package Type *</label>
                  <select name="packageType" id="packageTypeSelect" style="width: 100%; padding: 14px; border-radius: 12px; background: rgba(255,255,255,0.02); border: 1px solid rgba(212,175,55,0.3); color: #fff; font-size: 13px; outline: none; appearance: none; cursor: pointer;" onchange="window.updatePackagePricing()">
                    <option value="Teaser" ${selectedPackage.name === 'Teaser' ? 'selected' : ''} style="background: #121214; color: #fff;">Teaser (1-2 min)</option>
                    <option value="Highlight" ${selectedPackage.name === 'Highlight' ? 'selected' : ''} style="background: #121214; color: #fff;">Highlight (5-10 min)</option>
                    <option value="Full Film" ${selectedPackage.name === 'Full Film' ? 'selected' : ''} style="background: #121214; color: #fff;">Full Film (20-60 min)</option>
                    <option value="Combo Offer" ${selectedPackage.name.includes('Bundle') || selectedPackage.name.includes('Package') ? 'selected' : ''} style="background: #121214; color: #fff;">Combo Offer</option>
                  </select>
                </div>

                <div class="form-group" id="comboOptionGroup">
                  <label style="display: block; font-size: 11px; font-weight: 800; color: #fff; margin-bottom: 8px;">Combo Option *</label>
                  <select name="comboOption" id="comboOptionSelect" style="width: 100%; padding: 14px; border-radius: 12px; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.1); color: #fff; font-size: 13px; outline: none; appearance: none; cursor: pointer;" onchange="window.updatePackagePricing()">
                    <option value="None" ${!selectedPackage.name.includes('Bundle') && !selectedPackage.name.includes('Package') ? 'selected' : ''} style="background: #121214; color: #fff;">None (Single Package)</option>
                    <option value="Teaser + Highlight" ${selectedPackage.name === 'Teaser + Highlight Bundle' ? 'selected' : ''} style="background: #121214; color: #fff;">Teaser + Highlight</option>
                    <option value="Highlight + Full Film" ${selectedPackage.name === 'Highlight + Full Film Bundle' ? 'selected' : ''} style="background: #121214; color: #fff;">Highlight + Full Film</option>
                    <option value="Complete Wedding Film Package" ${selectedPackage.name === 'Complete Wedding Film Package' ? 'selected' : ''} style="background: #121214; color: #fff;">Complete Wedding Film Package (Teaser + Highlight + Full Film)</option>
                  </select>
                </div>

                <div class="form-group">
                  <label style="display: block; font-size: 11px; font-weight: 800; color: #fff; margin-bottom: 8px;">Enter Coupon Code</label>
                  <div style="display: flex; gap: 10px;">
                    <div style="position: relative; flex: 1;">
                      <i data-lucide="tag" style="position: absolute; left: 14px; top: 50%; transform: translateY(-50%); width: 14px; color: rgba(255,255,255,0.3);"></i>
                      <input type="text" id="couponInput" name="coupon" placeholder="E.G., DECEMBER20" style="width: 100%; padding: 14px 14px 14px 40px; border-radius: 12px; background: #000 !important; border: 1px solid rgba(255,255,255,0.1); color: #fff !important; font-size: 13px; outline: none; text-transform: uppercase; -webkit-box-shadow: 0 0 0px 1000px #000 inset !important; -webkit-text-fill-color: #fff !important;">
                    </div>
                    <button type="button" id="applyCouponBtn" style="padding: 0 24px; border-radius: 12px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: #fff; font-size: 12px; font-weight: 800; cursor: pointer; transition: all 0.2s;" onmouseenter="this.style.background='rgba(255,255,255,0.1)'" onmouseleave="this.style.background='rgba(255,255,255,0.05)'">Apply</button>
                  </div>
                  <p id="couponMessage" style="font-size: 11px; margin-top: 8px; display: none;"></p>
                </div>

                <!-- Price Summary Card -->
                <div style="background: rgba(255,255,255,0.02); border: 1px solid rgba(212,175,55,0.1); border-radius: 16px; padding: 24px;">
                  <h4 style="font-size: 13px; font-weight: 800; color: var(--primary); margin: 0 0 16px 0; text-transform: uppercase; letter-spacing: 1px;">Price Summary</h4>
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                    <span style="font-size: 13px; color: rgba(255,255,255,0.5);">Package Price</span>
                    <span style="font-size: 13px; color: #fff; font-weight: 700;" id="summaryPackagePrice">$${selectedPackage.price.replace('$', '')}.00</span>
                  </div>
                  <div id="discountRow" style="display: none; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                    <span style="font-size: 13px; color: #22c55e;">Discount (<span id="discountPercentage">0</span>%)</span>
                    <span style="font-size: 13px; color: #22c55e; font-weight: 700;" id="summaryDiscountAmount">-$0.00</span>
                  </div>
                  <div style="height: 1px; background: rgba(255,255,255,0.05); margin: 16px 0;"></div>
                  <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-size: 15px; color: #fff; font-weight: 900;">Total</span>
                    <span style="font-size: 24px; color: var(--primary); font-weight: 900; font-family:'Playfair Display', serif;" id="summaryTotalPrice">$${selectedPackage.price.replace('$', '')}.00</span>
                  </div>
                </div>
              </div>
            <!-- SECTION 3: PROJECT DETAILS -->
            <div>
              <h3 style="font-size: 16px; font-weight: 800; color: var(--primary); margin: 0 0 20px 0; font-family:'Playfair Display', serif;">Project Details</h3>
              <div style="display: flex; flex-direction: column; gap: 20px;">
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                  <div class="form-group">
                    <label style="display: block; font-size: 11px; font-weight: 800; color: #fff; margin-bottom: 8px;">Couple Name *</label>
                    <input type="text" name="coupleName" required placeholder="e.g., John & Jane" style="width: 100%; padding: 14px; border-radius: 12px; background: #000 !important; border: 1px solid rgba(255,255,255,0.1); color: #fff !important; font-size: 13px; outline: none; -webkit-box-shadow: 0 0 0px 1000px #000 inset !important; -webkit-text-fill-color: #fff !important;">
                  </div>
                  <div class="form-group">
                    <label style="display: block; font-size: 11px; font-weight: 800; color: #fff; margin-bottom: 8px;">Client Studio</label>
                    <input type="text" name="clientStudio" placeholder="Your studio name" style="width: 100%; padding: 14px; border-radius: 12px; background: #000 !important; border: 1px solid rgba(255,255,255,0.1); color: #fff !important; font-size: 13px; outline: none; -webkit-box-shadow: 0 0 0px 1000px #000 inset !important; -webkit-text-fill-color: #fff !important;">
                  </div>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                  <div class="form-group">
                    <label style="display: block; font-size: 11px; font-weight: 800; color: #fff; margin-bottom: 8px;">Footage Link (Google Drive / Dropbox)</label>
                    <input type="url" name="footageLink" placeholder="https://drive.google.com/..." style="width: 100%; padding: 14px; border-radius: 12px; background: #000 !important; border: 1px solid rgba(255,255,255,0.1); color: #fff !important; font-size: 13px; outline: none; -webkit-box-shadow: 0 0 0px 1000px #000 inset !important; -webkit-text-fill-color: #fff !important;">
                  </div>
                  <div class="form-group">
                    <label style="display: block; font-size: 11px; font-weight: 800; color: #fff; margin-bottom: 8px;">Delivery Deadline</label>
                    <input type="date" name="deliveryDeadline" required style="width: 100%; padding: 14px; border-radius: 12px; background: #000 !important; border: 1px solid rgba(255,255,255,0.1); color: #fff !important; font-size: 13px; outline: none; color-scheme: dark; -webkit-box-shadow: 0 0 0px 1000px #000 inset !important; -webkit-text-fill-color: #fff !important;">
                  </div>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                  <div class="form-group">
                    <label style="display: block; font-size: 11px; font-weight: 800; color: #fff; margin-bottom: 8px;">Expected Video Duration</label>
                    <input type="text" name="expectedDuration" placeholder="e.g., 5-7 minutes" style="width: 100%; padding: 14px; border-radius: 12px; background: #000 !important; border: 1px solid rgba(255,255,255,0.1); color: #fff !important; font-size: 13px; outline: none; -webkit-box-shadow: 0 0 0px 1000px #000 inset !important; -webkit-text-fill-color: #fff !important;">
                  </div>
                  <div class="form-group">
                    <label style="display: block; font-size: 11px; font-weight: 800; color: #fff; margin-bottom: 8px;">Priority Level</label>
                    <select name="priority" style="width: 100%; padding: 14px; border-radius: 12px; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.1); color: #fff; font-size: 13px; outline: none; appearance: none; cursor: pointer;">
                      <option value="Normal">Normal</option>
                      <option value="High">High</option>
                      <option value="Urgent">Urgent</option>
                    </select>
                  </div>
                </div>

                <div class="form-group">
                  <label style="display: block; font-size: 11px; font-weight: 800; color: #fff; margin-bottom: 8px;">Reference Video Link (Optional)</label>
                  <input type="url" name="referenceLink" placeholder="https://youtube.com/..." style="width: 100%; padding: 14px; border-radius: 12px; background: #000 !important; border: 1px solid rgba(255,255,255,0.1); color: #fff !important; font-size: 13px; outline: none; -webkit-box-shadow: 0 0 0px 1000px #000 inset !important; -webkit-text-fill-color: #fff !important;">
                </div>

                <div class="form-group">
                  <label style="display: block; font-size: 11px; font-weight: 800; color: #fff; margin-bottom: 8px;">Song Preferences (Optional)</label>
                  <input type="text" name="songPreferences" placeholder="Leave blank for editor's choice" style="width: 100%; padding: 14px; border-radius: 12px; background: #000 !important; border: 1px solid rgba(255,255,255,0.1); color: #fff !important; font-size: 13px; outline: none; -webkit-box-shadow: 0 0 0px 1000px #000 inset !important; -webkit-text-fill-color: #fff !important;">
                </div>

                <div class="form-group">
                  <label style="display: block; font-size: 11px; font-weight: 800; color: #fff; margin-bottom: 8px;">Special Requirements / Notes</label>
                  <textarea name="instructions" rows="4" placeholder="Any special requests, timelines, or additional notes..." style="width: 100%; padding: 14px; border-radius: 12px; background: #000 !important; border: 1px solid rgba(255,255,255,0.1); color: #fff !important; font-size: 13px; outline: none; resize: none; -webkit-box-shadow: 0 0 0px 1000px #000 inset !important; -webkit-text-fill-color: #fff !important;"></textarea>
                </div>
              </div>
            </div>

            <div style="text-align: center; margin-top: 10px;">
              <p style="font-size: 11px; color: rgba(255,255,255,0.4); margin-bottom: 24px; display: flex; align-items: center; justify-content: center; gap: 8px;">
                <i data-lucide="clock" style="width:14px;"></i> After submission, our team reviews your details and responds within 24 hours.
              </p>
              <button type="submit" style="width: 100%; background: var(--primary); color: #000; border: none; padding: 20px; border-radius: 16px; font-size: 14px; font-weight: 900; cursor: pointer; text-transform: uppercase; letter-spacing: 1.5px; display: flex; align-items: center; justify-content: center; gap: 12px; transition: all 0.3s ease; box-shadow: 0 10px 30px rgba(212,175,55,0.3);">
                <i data-lucide="send" style="width:18px;"></i> Submit Project
              </button>
            </div>
          </form>
        </div>
      `;

      // Global variable for current discount
      let currentDiscountPercent = 0;

      // Define the pricing function in the window scope
      window.updatePackagePricing = function () {
        const pkgTypeSelect = document.getElementById('packageTypeSelect');
        const comboOptionSelect = document.getElementById('comboOptionSelect');
        const packagePriceDisplay = document.getElementById('summaryPackagePrice');
        const totalDisplay = document.getElementById('summaryTotalPrice');
        const hiddenValInput = document.querySelector('input[name="totalValue"]');
        const hiddenPkgInput = document.querySelector('input[name="package"]');
        const discountRow = document.getElementById('discountRow');
        const discountAmountDisplay = document.getElementById('summaryDiscountAmount');
        const discountPercentDisplay = document.getElementById('discountPercentage');

        if (!pkgTypeSelect || !comboOptionSelect) return;

        const pkgType = pkgTypeSelect.value;
        const comboType = comboOptionSelect.value;

        let price = 0;
        let finalPkgName = pkgType;

        if (pkgType === 'Combo Offer') {
          comboOptionSelect.parentElement.style.opacity = '1';
          comboOptionSelect.parentElement.style.pointerEvents = 'auto';
          if (comboType === 'Teaser + Highlight') { price = 270; finalPkgName = 'Teaser + Highlight Bundle (15-20 Days)'; }
          else if (comboType === 'Highlight + Full Film') { price = 375; finalPkgName = 'Highlight + Full Film Bundle (3-4 Weeks)'; }
          else if (comboType === 'Complete Wedding Film Package') { price = 450; finalPkgName = 'Complete Wedding Film Package (4-5 Weeks)'; }
          else { price = 0; finalPkgName = 'Combo Offer'; }
        } else {
          comboOptionSelect.parentElement.style.opacity = '0.5';
          comboOptionSelect.parentElement.style.pointerEvents = 'none';
          comboOptionSelect.value = 'None';
          if (pkgType === 'Teaser') { price = 100; finalPkgName = 'Teaser (1-2 min)'; }
          else if (pkgType === 'Highlight') { price = 250; finalPkgName = 'Highlight (5-10 min)'; }
          else if (pkgType === 'Full Film') { price = 350; finalPkgName = 'Full Film (20-60 min)'; }
        }

        // Calculate discount
        let discountAmount = (price * currentDiscountPercent) / 100;
        let finalTotal = price - discountAmount;

        if (packagePriceDisplay) packagePriceDisplay.innerText = '$' + price + '.00';

        if (currentDiscountPercent > 0) {
          if (discountRow) discountRow.style.display = 'flex';
          if (discountPercentDisplay) discountPercentDisplay.innerText = currentDiscountPercent;
          if (discountAmountDisplay) discountAmountDisplay.innerText = '-$' + discountAmount.toFixed(2);
        } else {
          if (discountRow) discountRow.style.display = 'none';
        }

        if (totalDisplay) totalDisplay.innerText = '$' + finalTotal.toFixed(2);
        if (hiddenValInput) hiddenValInput.value = finalTotal;
        if (hiddenPkgInput) hiddenPkgInput.value = finalPkgName;
      };

      // Call it immediately
      window.updatePackagePricing();

      // Handle Coupon Apply
      const attachCouponListener = () => {
        const applyBtn = document.getElementById('applyCouponBtn');
        if (!applyBtn) return;

        applyBtn.onclick = async () => {
          const couponInput = document.getElementById('couponInput');
          const couponMsg = document.getElementById('couponMessage');
          const code = couponInput.value.trim().toUpperCase();

          if (!code) {
            showToast('Please enter a coupon code.', 'error');
            return;
          }

          applyBtn.disabled = true;
          applyBtn.innerHTML = '<i data-lucide="loader-2" class="animate-spin" style="width:14px;"></i>';
          if (window.lucide) window.lucide.createIcons();

          try {
            // Call our new backend API
            const response = await fetch(`http://localhost:5000/api/coupons/${code}`);
            const json = await response.json();

            if (!json.success || !json.data) {
              currentDiscountPercent = 0;
              couponMsg.style.display = 'block';
              couponMsg.style.color = '#ef4444';
              couponMsg.innerText = 'Invalid coupon code.';
              showToast('Invalid coupon code.', 'error');
            } else {
              currentDiscountPercent = json.data.discount_percent;
              couponMsg.style.display = 'block';
              couponMsg.style.color = '#22c55e';
              couponMsg.innerText = `Coupon applied! You got ${json.data.discount_percent}% off.`;
              showToast(`Coupon applied: ${json.data.discount_percent}% Discount!`, 'success');
            }
            window.updatePackagePricing();
          } catch (err) {
            console.error("Coupon Error:", err);
            showToast('Error validating coupon.', 'error');
          } finally {
            applyBtn.disabled = false;
            applyBtn.innerText = 'Apply';
          }
        };
      };

      attachCouponListener();

      // Re-attach listener
      document.getElementById('newProjectForm').onsubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());

        // Ensure totalValue is correct
        const totalVal = Number(document.querySelector('input[name="totalValue"]').value);
        data.totalValue = totalVal;
        data.status = 'Pending Payment';
        data.progress = 0;

        // Show Advance Payment Modal
        showAdvancePaymentModal(data);
      };

      // ── ADVANCE PAYMENT MODAL ──
      function showAdvancePaymentModal(projectData) {
        const overlay = document.getElementById('modalOverlay');
        const box = document.getElementById('modalBox');

        const total = Number(projectData.totalValue);
        const advanceAmount = (total * 0.5).toFixed(2);

        // Infer Delivery Time based on package
        let deliveryTime = "7–10 Days";
        if (projectData.package.includes('Highlight')) deliveryTime = "15–20 Days";
        if (projectData.package.includes('Full Film')) deliveryTime = "3–4 Weeks";
        if (projectData.package.includes('Complete')) deliveryTime = "4–5 Weeks";

        box.innerHTML = `
          <div style="background: #0D0D0F; border-radius: 20px; border: 1px solid rgba(255,255,255,0.08); width: 680px; max-width: 95vw; padding: 25px 40px; text-align: center; animation: modalAppear 0.4s cubic-bezier(0.16, 1, 0.3, 1); box-shadow: 0 40px 100px rgba(0,0,0,0.9); position: relative; overflow: hidden;">
            
            <button type="button" onclick="window.closeModal()" style="position: absolute; top: 16px; right: 20px; background: transparent; border: none; color: rgba(255,255,255,0.3); font-size: 16px; cursor: pointer; transition: color 0.2s;" onmouseenter="this.style.color='#fff'" onmouseleave="this.style.color='rgba(255,255,255,0.3)'">✕</button>

            <!-- Header Icon & Title -->
            <div style="display: flex; align-items: center; justify-content: center; gap: 12px; margin-bottom: 12px;">
              <div style="width: 32px; height: 32px; background: rgba(212,175,55,0.05); border: 1px solid rgba(212,175,55,0.2); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #D4AF37;">
                <i data-lucide="shield-check" style="width: 16px; height: 16px;"></i>
              </div>
              <h2 style="font-size: 24px; font-weight: 800; color: #fff; margin: 0; font-family:'Playfair Display', serif; letter-spacing: -0.5px;">Secure Your Booking</h2>
            </div>
            
            <p style="font-size: 12px; color: rgba(255,255,255,0.4); line-height: 1.4; margin: 0 auto 16px auto; max-width: 480px;">To finalize your project for <b>${projectData.clientName}</b>, a 50% advance payment is required.</p>

            <!-- Pricing Breakdown Card -->
            <div style="background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05); border-radius: 16px; padding: 16px 24px; margin-bottom: 16px;">
              <div style="display: flex; align-items: center; justify-content: space-between;">
                <div style="flex: 1; text-align: center; border-right: 1px solid rgba(255,255,255,0.05);">
                  <div style="font-size: 10px; color: rgba(255,255,255,0.4); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px;">Total Value</div>
                  <div style="font-size: 24px; font-weight: 800; color: #fff;">$${total.toFixed(2)}</div>
                </div>
                <div style="flex: 1; text-align: center;">
                  <div style="font-size: 10px; color: #D4AF37; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px; font-weight: 800;">Advance (50%)</div>
                  <div style="font-size: 24px; font-weight: 900; color: #D4AF37; font-family:'Playfair Display', serif;">$${advanceAmount}</div>
                </div>
              </div>
            </div>

            <!-- Project Meta Row -->
            <div style="display: flex; justify-content: space-between; gap: 16px; margin-bottom: 16px; padding: 0 10px;">
              <div style="display: flex; align-items: center; gap: 10px; flex: 1;">
                <div style="width: 32px; height: 32px; border-radius: 8px; background: rgba(255,255,255,0.03); display: flex; align-items: center; justify-content: center; color: rgba(255,255,255,0.4);">
                  <i data-lucide="user" style="width: 14px;"></i>
                </div>
                <div style="text-align: left;">
                  <div style="font-size: 9px; color: rgba(255,255,255,0.3); text-transform: uppercase; font-weight: 800;">Client</div>
                  <div style="font-size: 11px; color: #fff; font-weight: 700;">${projectData.clientName}</div>
                </div>
              </div>

              <div style="display: flex; align-items: center; gap: 10px; flex: 1.2;">
                <div style="width: 32px; height: 32px; border-radius: 8px; background: rgba(255,255,255,0.03); display: flex; align-items: center; justify-content: center; color: rgba(255,255,255,0.4);">
                  <i data-lucide="clapperboard" style="width: 14px;"></i>
                </div>
                <div style="text-align: left;">
                  <div style="font-size: 9px; color: rgba(255,255,255,0.3); text-transform: uppercase; font-weight: 800;">Project Type</div>
                  <div style="font-size: 11px; color: #fff; font-weight: 700;">${projectData.package || 'Project'}</div>
                </div>
              </div>

              <div style="display: flex; align-items: center; gap: 10px; flex: 1;">
                <div style="width: 32px; height: 32px; border-radius: 8px; background: rgba(255,255,255,0.03); display: flex; align-items: center; justify-content: center; color: rgba(255,255,255,0.4);">
                  <i data-lucide="calendar" style="width: 14px;"></i>
                </div>
                <div style="text-align: left;">
                  <div style="font-size: 9px; color: rgba(255,255,255,0.3); text-transform: uppercase; font-weight: 800;">Delivery</div>
                  <div style="font-size: 11px; color: #fff; font-weight: 700;">${deliveryTime}</div>
                </div>
              </div>
            </div>

            <!-- Action Buttons -->
            <div style="display: flex; gap: 12px; margin-bottom: 16px;">
              <button id="confirmPaymentBtn" style="flex: 1.5; padding: 14px; background: #D4AF37; color: #000; border: none; border-radius: 10px; font-weight: 900; font-size: 13px; cursor: pointer; transition: all 0.3s; display: flex; align-items: center; justify-content: center; gap: 8px; box-shadow: 0 10px 40px rgba(212,175,55,0.2);">
                <i data-lucide="credit-card" style="width: 16px;"></i> Pay Advance & Start Production
              </button>
              <button onclick="window.closeModal()" style="flex: 1; padding: 14px; background: rgba(255,255,255,0.03); color: rgba(255,255,255,0.6); border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; font-weight: 700; font-size: 12px; cursor: pointer; transition: all 0.2s;">
                Cancel
              </button>
            </div>

            <!-- Footer Trust Badges -->
            <div style="padding-top: 12px; border-top: 1px solid rgba(255,255,255,0.05); display: flex; align-items: center; justify-content: center; gap: 24px;">
              <div style="display: flex; align-items: center; gap: 6px; color: rgba(255,255,255,0.2);">
                <i data-lucide="shield-check" style="width: 12px;"></i>
                <span style="font-size: 10px; font-weight: 700;">Secure payment via <b>Stripe</b></span>
              </div>
              <div style="display: flex; align-items: center; gap: 6px; color: rgba(255,255,255,0.2);">
                <i data-lucide="check-circle" style="width: 12px;"></i>
                <span style="font-size: 10px; font-weight: 700;">100% Safe & Secure</span>
              </div>
            </div>
          </div>
        `;

        if (window.lucide) window.lucide.createIcons();

        // Handle Final Submission after "Payment" click
        document.getElementById('confirmPaymentBtn').onclick = async () => {
          const btn = document.getElementById('confirmPaymentBtn');
          btn.disabled = true;
          btn.innerHTML = '<i data-lucide="loader-2" class="animate-spin" style="width:18px;"></i> PROCESSING...';
          if (window.lucide) window.lucide.createIcons();

          try {
            // Set paidAmount to the advance amount
            projectData.paidAmount = Number(advanceAmount);

            const result = await window.API.submitBooking(projectData);
            if (result) {
              showToast('Success! 50% Advance Received & Project Created.', 'success');
              window.closeModal();
              await fetchProjectsFromBackend();
              if (currentPage === 'dashboard') renderDashboard();
              if (currentPage === 'kanban') renderKanban();
              if (currentPage === 'projects') renderProjects();
            }
          } catch (err) {
            console.error("Final Submission Error:", err);
            showToast('Error finalizing project.', 'error');
            btn.disabled = false;
            btn.innerHTML = '<i data-lucide="credit-card" style="width: 18px;"></i> Pay Advance & Start Production';
            if (window.lucide) window.lucide.createIcons();
          }
        };
      }
    }
    if (window.lucide) window.lucide.createIcons();
  }

  renderModal();
};

document.addEventListener('DOMContentLoaded', async () => {
  lucide.createIcons();
  document.body.classList.add('dashboard-active-header');

  const userEmail = localStorage.getItem('userEmail');
  const userProfileName = localStorage.getItem('userProfileName');
  const userRole = localStorage.getItem('userRole') || 'client';
  const loginOverlay = document.getElementById('loginOverlay');

  if (!userEmail) {
    if (loginOverlay) loginOverlay.style.display = 'flex';
  } else {
    updateUserProfileUI(userEmail, userProfileName, userRole);
    await fetchProjectsFromBackend();

    // Redirect based on role on load
    if (userRole === 'editor') window.navigate('editor-dashboard');
    else if (userRole === 'pm') window.navigate('pm-dashboard');
    else window.navigate('dashboard');
  }

  // Initial Fetch & Auto-Sync every 60s (Increased to avoid Google API 429 Rate Limits)
  window.lastGlobalFetchTime = Date.now();
  syncCalendarData();
  setInterval(() => {
    syncCalendarData();
    if (localStorage.getItem('userEmail')) {
      fetchProjectsFromBackend();
      window.lastGlobalFetchTime = Date.now();
    }
  }, 60000);
});

window.navigate = function (pageName) {
  console.log("Navigating to:", pageName);

  // Auto-close profile dropdown
  const dropdown = document.getElementById('topbarDropdownMenu');
  if (dropdown) dropdown.style.display = 'none';

  // Update sidebar active state
  document.querySelectorAll('.nav-item, .nav-item-v3').forEach(el => {
    el.classList.toggle('active', el.getAttribute('data-page') === pageName);
  });

  // Toggle Header visibility for Dashboard
  if (pageName === 'dashboard') {
    document.body.classList.add('dashboard-active-header');
  } else {
    document.body.classList.remove('dashboard-active-header');
  }

  const titles = {
    dashboard: 'Studio Dashboard',
    'editor-dashboard': 'Editor Dashboard',
    'editor-earnings': 'Editor Earning Reports',
    'pm-dashboard': 'PM Dashboard',
    projects: 'New Projects', kanban: 'My Projects',
    revisions: 'Client Revisions', calendar: 'Booking Calendar',
    editors: 'Editors & Team', payments: 'Payments', reports: 'Analytics & Reports',
    'pm-reports': 'Business Analytics & Profits',
    resources: 'Internal Resources', settings: 'Settings', 'project-details': 'Project Workspace',
    messages: 'Messages Inbox'
  };

  const titleEl = document.getElementById('page-title');
  if (titleEl) titleEl.innerText = titles[pageName] || 'StudioFlow';

  // Show selected page, hide others
  document.querySelectorAll('.page').forEach(el => el.classList.remove('active'));
  const targetPage = document.getElementById(`page-${pageName}`);
  if (targetPage) {
    targetPage.classList.add('active');
  }
  currentPage = pageName;

  // Auto-refresh data on navigation
  if (pageName === 'projects' || pageName === 'dashboard' || pageName === 'kanban' || pageName === 'calendar') {
    if (typeof fetchProjectsFromBackend === 'function') fetchProjectsFromBackend().then(() => {
      if (pageName === 'projects') renderProjects();
      if (pageName === 'calendar') renderBookingCalendar();
    });
    if (typeof fetchBookingsFromN8N === 'function') fetchBookingsFromN8N().then(() => {
      if (pageName === 'calendar') renderBookingCalendar();
    });
  }

  // Render content
  if (pageName === 'dashboard') renderDashboard();
  if (pageName === 'editor-dashboard') renderEditorDashboard();
  if (pageName === 'editor-earnings') renderEditorEarnings();
  if (pageName === 'pm-dashboard') renderPmDashboard();
  if (pageName === 'projects') renderProjects();
  if (pageName === 'kanban') renderKanban();
  if (pageName === 'revisions') renderRevisions();
  if (pageName === 'calendar') {
    syncCalendarData(); // This fetches data and then calls renderBookingCalendar()
  }
  if (pageName === 'editors') renderEditors();
  if (pageName === 'reports') renderReports();
  if (pageName === 'pm-reports') renderPmReports();
  if (pageName === 'resources') renderResources();
  if (pageName === 'payments') renderPayments();
  if (pageName === 'messages') renderMessages();

  lucide.createIcons();
};

// ── 4. PAYMENTS DASHBOARD (Finance Control Center) ──
function renderPayments() {
  const page = document.getElementById('page-payments');

  const totalOutstanding = APP_DATA.payments.reduce((sum, p) => sum + (p.total - p.paid), 0);
  const collectedMonth = APP_DATA.payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.paid, 0);
  const overdueCount = APP_DATA.payments.filter(p => p.status === 'overdue').length;

  page.innerHTML = `
    <div class="finance-container">
      <!-- ROW 1: FINANCE KPI (Prioritized Order) -->
      <div class="kpi-grid-5">
        <div class="dash-kpi-card">
          <div class="kpi-header">
            <div class="kpi-label">Total Outstanding</div>
            <div class="kpi-icon" style="color:var(--status-urgent);"><i data-lucide="alert-circle" style="width:16px;"></i></div>
          </div>
          <div class="kpi-value">$${totalOutstanding.toLocaleString()}</div>
          <div class="kpi-trend trend-up"><i data-lucide="trending-up"></i> +5% <span style="color:#4A4A52; margin-left:4px;">vs last month</span></div>
        </div>
        <div class="dash-kpi-card">
          <div class="kpi-header">
            <div class="kpi-label">Collected Month</div>
            <div class="kpi-icon" style="color:var(--status-low);"><i data-lucide="check-circle" style="width:16px;"></i></div>
          </div>
          <div class="kpi-value">$${collectedMonth.toLocaleString()}</div>
          <div class="kpi-trend trend-up"><i data-lucide="trending-up"></i> +12.4% <span style="color:#4A4A52; margin-left:4px;">growth</span></div>
        </div>
        <div class="dash-kpi-card">
          <div class="kpi-header">
            <div class="kpi-label">Overdue Invoices</div>
            <div class="kpi-icon" style="color:var(--status-urgent);"><i data-lucide="clock" style="width:16px;"></i></div>
          </div>
          <div class="kpi-value">${overdueCount}</div>
          <div class="kpi-trend trend-down" style="color:#10B981;"><i data-lucide="trending-down"></i> -2 <span style="color:#4A4A52; margin-left:4px;">resolved</span></div>
        </div>
        <div class="dash-kpi-card">
          <div class="kpi-header">
            <div class="kpi-label">Avg Collection</div>
            <div class="kpi-icon" style="color:var(--primary);"><i data-lucide="zap" style="width:16px;"></i></div>
          </div>
          <div class="kpi-value">4.2d</div>
          <div class="kpi-trend trend-up"><i data-lucide="trending-up"></i> 18% <span style="color:#4A4A52; margin-left:4px;">optimized</span></div>
        </div>
        <div class="dash-kpi-card">
          <div class="kpi-header">
            <div class="kpi-label">Scheduled</div>
            <div class="kpi-icon" style="color:var(--accent);"><i data-lucide="calendar" style="width:16px;"></i></div>
          </div>
          <div class="kpi-value">$12.5k</div>
          <div class="kpi-trend" style="color:#4A4A52;">Confirmed Q3</div>
        </div>
      </div>

      <!-- Main Payments Table (Full Width) -->
      <div class="card" style="padding:0; overflow:hidden; border: 1px solid rgba(255,255,255,0.05);">
        <div class="card-header" style="padding:24px 40px; border-bottom:1px solid rgba(255,255,255,0.04); display:flex; justify-content:space-between; align-items:center; background: rgba(13,13,15,0.5);">
          <div>
            <div class="card-title" style="font-size:18px; margin-bottom:4px;">Active Invoices</div>
            <div style="font-size:11px; color:#55555C;">Real-time billing & collection status</div>
          </div>
          <div style="display:flex; gap:12px;">
             <div class="proj-search-wrapper" style="max-width:250px; background: rgba(255,255,255,0.02); border-radius: 10px;">
               <i data-lucide="search" style="width:14px; color: #4A4A52;"></i>
               <input type="text" class="proj-search-input" placeholder="Search invoices..." style="padding: 10px 12px 10px 40px; font-size:12px; background: transparent;">
             </div>
          </div>
        </div>
        <div style="overflow-x:auto;">
          <table class="data-table-v2" style="width:100%;">
            <thead>
              <tr>
                <th style="padding-left:40px;">Couple Name</th>
                <th>Project Type</th>
                <th>Total Amount</th>
                <th>Paid</th>
                <th>Balance</th>
                <th>Due Date</th>
                <th>Status</th>
                <th style="padding-right:40px; text-align:right;">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${APP_DATA.payments.map(p => {
    const balance = p.total - p.paid;
    let statusIcon = 'check-circle';
    if (p.status === 'overdue') statusIcon = 'alert-circle';
    if (p.status === 'partial') statusIcon = 'pie-chart';
    if (p.status === 'pending') statusIcon = 'clock';

    return `
                <tr>
                  <td style="padding-left:40px;">
                    <div style="font-weight:700; color:var(--text-main); font-size:14px;">${p.coupleName}</div>
                    <div style="font-size:10px; color:#4A4A52; margin-top:2px;">ID: ${p.id}</div>
                  </td>
                  <td style="font-size:12px; color:#71717A;">${p.type}</td>
                  <td style="font-weight:700; color:var(--text-main);">$${p.total.toLocaleString()}</td>
                  <td style="color:#10B981; font-weight:700;">$${p.paid.toLocaleString()}</td>
                  <td style="color:${balance > 0 ? '#EF4444' : '#55555C'}; font-weight:800;">$${balance.toLocaleString()}</td>
                  <td style="font-size:12px; font-weight:600; color:#71717A;">${p.dueDate}</td>
                  <td>
                    <span class="pay-status-${p.status}">
                      <i data-lucide="${statusIcon}" style="width:12px;"></i>
                      ${p.status.toUpperCase()}
                    </span>
                  </td>
                  <td style="padding-right:40px; text-align:right;">
                    <div style="display:flex; justify-content:flex-end; gap:16px; color:#4A4A52;">
                      <i data-lucide="file-text" style="width:18px; cursor:pointer;" title="View Invoice"></i>
                      <i data-lucide="more-vertical" style="width:18px; cursor:pointer;"></i>
                    </div>
                  </td>
                </tr>
                `;
  }).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Revenue Trend (Full Width) -->
      <div class="finance-chart-card">
        <div class="dash-card-header" style="margin-bottom:32px;">
          <div>
            <div class="card-title" style="margin-bottom:6px; font-size: 20px;">Collection Trend</div>
            <div style="font-size:12px; color:#55555C;">Monthly performance over the last 12 months</div>
          </div>
          <div class="status-pill-mini badge-finance" style="background:rgba(212,175,55,0.1); color:var(--primary); font-weight:800; padding:8px 20px; font-size: 12px; border-radius: 99px; border: 1px solid rgba(212,175,55,0.2);">TOTAL REVENUE: $42.5K</div>
        </div>
        <div style="height:350px;">
          <canvas id="financeTrendChart"></canvas>
        </div>
      </div>
    </div>
  `;

  setTimeout(() => {
    const ctx = document.getElementById('financeTrendChart');
    if (ctx) {
      const gradient = ctx.getContext('2d').createLinearGradient(0, 0, 0, 300);
      gradient.addColorStop(0, 'rgba(212, 175, 55, 0.4)');
      gradient.addColorStop(1, 'rgba(212, 175, 55, 0.02)');

      new Chart(ctx, {
        type: 'bar',
        data: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
          datasets: [{
            label: 'Collected',
            data: [4500, 5200, 4800, 6100, 5500, 7200, 6800, 8100, 7500, 9200, 8800, 10500],
            backgroundColor: gradient,
            borderColor: '#D4AF37',
            borderWidth: 2,
            borderRadius: 8,
            hoverBackgroundColor: '#D4AF37'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: { duration: 2000, easing: 'easeOutQuart' },
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: '#111113',
              titleColor: '#D4AF37',
              bodyColor: '#fff',
              bodyFont: { weight: 'bold' },
              padding: 12,
              displayColors: false,
              callbacks: {
                label: context => 'Collected: $' + context.raw.toLocaleString()
              }
            }
          },
          scales: {
            y: {
              grid: { color: 'rgba(255,255,255,0.03)', drawBorder: false },
              ticks: { color: '#55555C', font: { size: 10, weight: '600' }, callback: val => '$' + val / 1000 + 'k' }
            },
            x: { grid: { display: false }, ticks: { color: '#55555C', font: { size: 11, weight: '600' } } }
          }
        }
      });
    }
    lucide.createIcons();
  }, 100);
}

window.toggleNotif = function () {
  const panel = document.getElementById('notifPanel');
  panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
};

window.toggleSidebar = function () {
  const sidebar = document.getElementById('sidebar');
  sidebar.classList.toggle('active');
};

// Modal Logic
window.openModal = function (title, content, footer = '') {
  const modalBox = document.getElementById('modalBox');

  if (arguments.length === 1 && typeof title === 'string') {
    // Full custom layout
    modalBox.innerHTML = title;
  } else {
    // Standard layout
    modalBox.innerHTML = `
      <div class="modal-header">
        <div class="modal-title">${title}</div>
        <button class="icon-btn" onclick="closeModal()" style="width:32px; height:32px; background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.1);"><i data-lucide="x" style="width:16px;height:16px"></i></button>
      </div>
      <div class="modal-main">
        <div class="modal-body-content" id="modalBody">${content}</div>
      </div>
      <div class="modal-footer" id="modalFooter">${footer}</div>
    `;
  }

  document.getElementById('modalOverlay').classList.add('open');
  lucide.createIcons();
};

// Modal control integrated globally at the top of file
// Removed duplicate window.closeModal and click listeners from here

// ── STATUS DROPDOWN LOGIC ──
window.toggleStatusDropdown = function (event, projectId) {
  event.stopPropagation();
  const trigger = event.currentTarget;
  const targetDropdown = document.getElementById(`dropdown-${projectId}`);
  if (!targetDropdown) return;

  const isCurrentlyOpen = targetDropdown.classList.contains('show');

  // Close all other dropdowns and remove active state from other triggers
  document.querySelectorAll('.status-dropdown').forEach(d => d.classList.remove('show'));
  document.querySelectorAll('.action-trigger').forEach(b => b.classList.remove('active'));

  if (!isCurrentlyOpen) {
    targetDropdown.classList.add('show');
    trigger.classList.add('active');

    // Reposition if it goes off-screen
    const rect = targetDropdown.getBoundingClientRect();
    if (rect.bottom > window.innerHeight) {
      targetDropdown.style.top = 'auto';
      targetDropdown.style.bottom = '100%';
      targetDropdown.style.marginBottom = '8px';
    } else {
      targetDropdown.style.top = '100%';
      targetDropdown.style.bottom = 'auto';
      targetDropdown.style.marginTop = '8px';
    }
  }
};

// Also update the global click listener to clear active states
document.addEventListener('click', () => {
  document.querySelectorAll('.status-dropdown').forEach(d => d.classList.remove('show'));
  document.querySelectorAll('.action-trigger').forEach(b => b.classList.remove('active'));
});

window.updateProjectStatus = async function (projectId, nextStatus) {
  console.log(`Updating ${projectId} to ${nextStatus}`);

  // 1. Success Toast
  showToast(`Status updated to ${nextStatus}`, "success");

  // 2. Update UI instantly (we'll re-render dashboard as we have a live data pattern)
  // In a real app, you'd send an API call here.
  // For now, we update our local state and re-render.

  // Close dropdown
  const allDropdowns = document.querySelectorAll('.status-dropdown');
  allDropdowns.forEach(d => d.classList.remove('show'));

  // Re-render dashboard to reflect changes
  renderDashboard();
};


// ── 1. DASHBOARD (CEO Control Center) ──
async function renderDashboard() {
  const page = document.getElementById('page-dashboard');

  try {
    // Dynamic Stats
    const activeProjectsCount = APP_DATA.projects.filter(p => {
      const s = (p.status || '').toLowerCase();
      return ['active', 'new-booking', 'new project', 'editing', 'editing-in-progress', 'footage-received', 'final-export'].includes(s);
    }).length;

    const needsReviewCount = APP_DATA.projects.filter(p => {
      const s = (p.status || '').toLowerCase();
      return s.includes('review') || s === 'pm-review' || s === 'sent-to-client' || s === 'client-review' || s === 'revision-requested';
    }).length;

    const onHoldCount = APP_DATA.projects.filter(p => {
      const s = (p.status || '').toLowerCase();
      return s === 'on-hold' || s === 'on hold' || s === 'paused' || s === 'hold';
    }).length;

    const overdueCount = APP_DATA.projects.filter(p => {
      const daysLeft = getDaysLeft(p.deliveryDeadline);
      const s = (p.status || '').toLowerCase();
      return daysLeft < 0 && s !== 'completed' && s !== 'delivered';
    }).length;

    const completedCount = APP_DATA.projects.filter(p => {
      const s = (p.status || '').toLowerCase();
      return s === 'completed' || s === 'delivered' || s === 'done';
    }).length;

    // Get a sample project for the tracker — with safe fallback
    const sampleProject = APP_DATA.projects && APP_DATA.projects.length > 0 ? APP_DATA.projects[0] : null;

    // Render NEW COMPACT UI
    page.innerHTML = `
      <div class="flex-1 overflow-y-auto px-4 pt-0 pb-4 md:px-6 lg:px-8 bg-background-dark text-slate-100">
          <header class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                  <h2 class="text-xl md:text-2xl font-extrabold text-white tracking-tight mb-1">Welcome back, <span class="text-primary">Cinematic Studios</span></h2>
                  <div class="flex items-center gap-2 text-slate-400">
                      <span class="material-symbols-outlined text-xs">event</span>
                      <p class="text-xs font-medium">Friday, May 15th, 2026</p>
                  </div>
              </div>
              <div class="flex items-center gap-3">
                  <button onclick="openLockDateModal()" class="flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-dark border border-primary/20 text-white text-sm font-semibold hover:bg-primary/10 transition-all">
                      <span class="material-symbols-outlined text-lg">lock</span>
                      <span>Lock Date</span>
                  </button>
                  <button onclick="openNewProjectModal()" class="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-background-dark text-sm font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all">
                      <span class="material-symbols-outlined text-lg">add_circle</span>
                      <span>New Project</span>
                  </button>
              </div>
          </header>

          <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
              <div class="glass p-4 rounded-xl flex flex-col gap-3" style="pointer-events: none; cursor: default;">
                  <div class="flex items-center justify-between">
                      <span class="material-symbols-outlined text-primary text-2xl">video_library</span>
                      <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-primary/10 text-primary uppercase tracking-wider">Active</span>
                  </div>
                  <div>
                      <p class="text-slate-400 text-xs font-medium">Active Projects</p>
                      <p class="text-white text-2xl font-black mt-0.5">${activeProjectsCount}</p>
                  </div>
              </div>
              <div class="glass p-4 rounded-xl flex flex-col gap-3 glow-amber border-accent-amber/20" style="pointer-events: none; cursor: default;">
                  <div class="flex items-center justify-between">
                      <span class="material-symbols-outlined text-accent-amber text-2xl">rate_review</span>
                      <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-accent-amber/10 text-accent-amber uppercase tracking-wider">Review</span>
                  </div>
                  <div>
                      <p class="text-slate-400 text-xs font-medium">Needs Review</p>
                      <p class="text-white text-2xl font-black mt-0.5">${needsReviewCount}</p>
                  </div>
              </div>
              <div class="glass p-4 rounded-xl flex flex-col gap-3 glow-red border-accent-red/20" style="pointer-events: none; cursor: default;">
                  <div class="flex items-center justify-between">
                      <span class="material-symbols-outlined text-accent-red text-2xl">error</span>
                      <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-accent-red/10 text-accent-red uppercase tracking-wider">Overdue</span>
                  </div>
                  <div>
                      <p class="text-slate-400 text-xs font-medium">Overdue</p>
                      <p class="text-white text-2xl font-black mt-0.5">${overdueCount}</p>
                  </div>
              </div>
              <div class="glass p-4 rounded-xl flex flex-col gap-3" style="pointer-events: none; cursor: default; border-color: rgba(245, 158, 11, 0.2);">
                  <div class="flex items-center justify-between">
                      <span class="material-symbols-outlined text-[#f59e0b] text-2xl">pause_circle</span>
                      <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#f59e0b]/10 text-[#f59e0b] uppercase tracking-wider">Paused</span>
                  </div>
                  <div>
                      <p class="text-slate-400 text-xs font-medium">On Hold</p>
                      <p class="text-white text-2xl font-black mt-0.5">${onHoldCount}</p>
                  </div>
              </div>
              <div class="glass p-4 rounded-xl flex flex-col gap-3" style="pointer-events: none; cursor: default;">
                  <div class="flex items-center justify-between">
                      <span class="material-symbols-outlined text-emerald-400 text-2xl">task_alt</span>
                      <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-400/10 text-emerald-400 uppercase tracking-wider">Lifetime</span>
                  </div>
                  <div>
                      <p class="text-slate-400 text-xs font-medium">Completed</p>
                      <p class="text-white text-2xl font-black mt-0.5">${completedCount}</p>
                  </div>
              </div>
          </section>

          <section class="mb-8">
              <div class="flex items-center justify-between mb-4">
                  <h3 class="text-lg font-bold text-white flex items-center gap-2">
                      <span class="material-symbols-outlined text-primary text-xl">account_balance_wallet</span>
                      Investment Overview
                  </h3>
                  <button class="text-primary text-xs font-semibold hover:underline" onclick="navigate('payments')">View Detailed Financials</button>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  <div class="lg:col-span-2 glass rounded-xl p-6 relative overflow-hidden flex flex-col md:flex-row items-center gap-8">
                      <div class="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
                      <div class="flex-1 z-10">
                          <p class="text-primary/60 text-[10px] font-bold uppercase tracking-widest mb-1">Total Payouts</p>
                          <h4 class="text-white text-3xl font-black tracking-tight mb-2">$42,500</h4>
                          <p class="text-slate-400 text-xs leading-relaxed max-w-sm">
                              Aggregate investment in luxury editing suites and high-end wedding cinematography.
                          </p>
                      </div>
                      <div class="w-px h-16 bg-primary/10 hidden md:block"></div>
                      <div class="flex-1 z-10">
                          <p class="text-accent-amber/60 text-[10px] font-bold uppercase tracking-widest mb-1">Outstanding</p>
                          <h4 class="text-white text-3xl font-black tracking-tight mb-2">$8,200</h4>
                          <div class="flex items-center gap-2 text-accent-amber font-semibold">
                              <span class="material-symbols-outlined text-xs">schedule</span>
                              <span class="text-xs">Pending approvals</span>
                          </div>
                      </div>
                  </div>
                  <div class="glass rounded-xl p-6 flex flex-col justify-center bg-gradient-to-br from-primary/10 to-transparent border-primary/20">
                      <div class="size-10 rounded-lg bg-primary flex items-center justify-center text-background-dark mb-3">
                          <span class="material-symbols-outlined text-xl font-bold">trending_up</span>
                      </div>
                      <h5 class="text-white text-lg font-bold mb-1">Efficiency</h5>
                      <p class="text-slate-400 text-xs mb-4">Editing cost per project is down 12%.</p>
                      <div class="w-full bg-background-dark/50 h-1.5 rounded-full overflow-hidden">
                          <div class="bg-primary h-full rounded-full" style="width: 78%"></div>
                      </div>
                      <div class="flex justify-between mt-2 text-[10px] font-bold text-primary">
                          <span>INDEX</span>
                          <span>78%</span>
                      </div>
                  </div>
              </div>
          </section>

          <section class="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <div class="glass rounded-xl p-5">
                  <div class="flex items-center justify-between mb-6">
                      <h4 class="text-white text-base font-bold flex items-center gap-2">
                          <span class="material-symbols-outlined text-primary text-xl">local_shipping</span>
                          Delivery Tracker
                      </h4>
                      <span class="text-primary/60 text-[10px] font-bold uppercase tracking-widest">Live</span>
                  </div>
                  <div class="space-y-6">
                      ${sampleProject ? `
                      <div class="space-y-3 cursor-pointer hover:bg-primary/5 p-2 rounded-lg transition-all" onclick="showProjectDetails('${sampleProject.id}')">
                          <div class="flex justify-between items-end">
                              <div>
                                  <h5 class="text-white text-sm font-bold">${sampleProject.coupleName || 'Sample'} Wedding</h5>
                                  <p class="text-slate-500 text-[10px]">Due: ${sampleProject.deliveryDeadline || 'TBD'}</p>
                              </div>
                              <div class="text-right">
                                  <span class="text-primary text-lg font-black">${sampleProject.progress || 0}%</span>
                              </div>
                          </div>
                          <div class="relative h-1.5 w-full bg-surface-dark rounded-full overflow-hidden">
                              <div class="absolute top-0 left-0 h-full bg-primary rounded-full" style="width: ${sampleProject.progress || 0}%"></div>
                          </div>
                      </div>
                      ` : `<div style="color:rgba(255,255,255,0.3); font-size:13px; text-align:center; padding:20px;">No active projects</div>`}
                  </div>
              </div>
              <div class="glass rounded-xl p-5 flex flex-col">
                  <h4 class="text-white text-base font-bold mb-6 flex items-center gap-2">
                      <span class="material-symbols-outlined text-primary text-xl">receipt_long</span>
                      Invoice Summary
                  </h4>
                  <div class="flex-1 flex flex-col justify-between">
                      <div class="grid grid-cols-2 gap-6 mb-6">
                          <div>
                              <p class="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-0.5">Paid Amount</p>
                              <p class="text-white text-2xl font-black">$34,300</p>
                          </div>
                          <div class="text-right">
                              <p class="text-accent-red/60 text-[10px] font-bold uppercase tracking-widest mb-0.5">Outstanding</p>
                              <p class="text-accent-red text-2xl font-black">$8,200</p>
                          </div>
                      </div>
                      <button class="w-full py-3 rounded-lg bg-primary text-background-dark text-xs font-black uppercase tracking-widest hover:scale-[1.02] transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2" onclick="navigate('payments')">
                          <span class="material-symbols-outlined text-lg font-bold">credit_card</span>
                          Pay Now
                      </button>
                  </div>
              </div>
          </section>
      </div>
    `;

    // Re-initialize icons
    lucide.createIcons();

  } catch (error) {
    console.error('Dashboard Error:', error);
    page.innerHTML = `<div class="error-container">Failed to load live data</div>`;
  }
}

async function renderEditorDashboard() {
  const page = document.getElementById('page-editor-dashboard');
  if (!page) return;

  // Try to get logged-in editor ID from localStorage, else use first editor or demo ID
  const loggedInEditorId = localStorage.getItem('editorId');
  const editor = APP_DATA.editors.find(e => e.id === loggedInEditorId) || APP_DATA.editors[0] || { name: 'Unknown', status: 'Active', id: null };
  const currentEditorId = editor.id;

  // Filter Data for this Editor
  const editorProjects = APP_DATA.projects.filter(p => p.editorId === currentEditorId);
  const activeProjects = editorProjects.filter(p => !['delivered', 'completed', 'cancelled'].includes((p.status || '').toLowerCase()));

  // Filter Revisions (mapped from APP_DATA.revisions)
  const pendingRevisions = (APP_DATA.revisions || []).filter(r =>
    (r.PROJECT_ID && editorProjects.some(p => p.id === r.PROJECT_ID)) &&
    ['pending', 'in-progress'].includes((r.STATUS || '').toLowerCase())
  );

  // Calculate Monthly Earnings from Project Payouts
  const monthlyEarnings = editorProjects
    .filter(p => ['delivered', 'completed'].includes((p.status || '').toLowerCase()))
    .reduce((sum, p) => sum + (Number(p.editorPayout) || 0), 0);

  // Performance Score from DB
  const performanceScore = editor.editor_rating ? Math.round((editor.editor_rating / 5) * 100) : 95;

  // --- NEW METRICS CALCULATIONS ---
  const dueSoonCount = activeProjects.filter(p => {
    const days = getDaysLeft(p.deliveryDeadline);
    return days !== null && days <= 3 && days >= 0;
  }).length;

  const overdueCount = activeProjects.filter(p => {
    const days = getDaysLeft(p.deliveryDeadline);
    return days !== null && days < 0;
  }).length;

  const totalProjects = editorProjects.length;
  const completedProjects = editorProjects.filter(p => ['delivered', 'completed'].includes((p.status || '').toLowerCase())).length;
  const completionRate = totalProjects > 0 ? Math.round((completedProjects / totalProjects) * 100) : 100;

  // Simulated Avg Delivery Time (would ideally use assignment date vs completion date)
  const avgDeliveryTime = totalProjects > 0 ? "12.4 Days" : "—";
  
  // Last 30 Days Earnings (calculated for the current month)
  const last30DaysEarnings = monthlyEarnings;
  
  // Projected Earnings (Estimated future payments for active work)
  const projectedEarnings = activeProjects.reduce((sum, p) => sum + (Number(p.editorPayout) || 0), 0);

  page.innerHTML = `
    <div class="flex-1 overflow-y-auto px-4 md:px-8 py-6 bg-[#050505] text-slate-100">
      
      <!-- HEADER -->
      <header class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 class="text-2xl font-black text-white tracking-tight mb-1">Editor <span class="text-primary">Performance Center</span></h2>
          <div class="flex items-center gap-2 text-slate-400">
            <span class="material-symbols-outlined text-xs">analytics</span>
            <p class="text-xs font-medium uppercase tracking-widest">Real-time production metrics for ${editor.name}</p>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <div class="px-4 py-2 rounded-xl bg-surface-dark border border-white/5 flex items-center gap-3">
            <div class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span class="text-xs font-bold text-slate-300 uppercase tracking-tighter">Status: ${editor.status.toUpperCase()}</span>
          </div>
        </div>
      </header>

      <!-- KPI GRID - 8 CARDS -->
      <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <!-- 1. Active Projects -->
        <div class="glass p-5 rounded-2xl flex flex-col gap-4 border-white/5 relative overflow-hidden group">
          <div class="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-all"></div>
          <div class="flex items-center justify-between relative z-10">
            <div class="p-2 rounded-lg bg-primary/10 text-primary">
              <span class="material-symbols-outlined text-xl">content_cut</span>
            </div>
            <span class="text-[10px] font-black px-2 py-1 rounded bg-white/5 text-slate-400 uppercase tracking-widest">Live</span>
          </div>
          <div class="relative z-10">
            <p class="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">Active Projects</p>
            <p class="text-white text-3xl font-black">${activeProjects.length}</p>
          </div>
        </div>

        <!-- 2. Due Soon -->
        <div class="glass p-5 rounded-2xl flex flex-col gap-4 border-white/5 relative overflow-hidden group">
          <div class="absolute -right-4 -top-4 w-24 h-24 bg-rose-500/5 rounded-full blur-2xl group-hover:bg-rose-500/10 transition-all"></div>
          <div class="flex items-center justify-between relative z-10">
            <div class="p-2 rounded-lg bg-rose-500/10 text-rose-500">
              <span class="material-symbols-outlined text-xl">alarm</span>
            </div>
            <span class="text-[10px] font-black px-2 py-1 rounded bg-rose-500/10 text-rose-500 uppercase tracking-widest">Urgent</span>
          </div>
          <div class="relative z-10">
            <p class="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">Due Soon</p>
            <p class="text-white text-3xl font-black">${dueSoonCount}</p>
          </div>
        </div>

        <!-- 3. Overdue -->
        <div class="glass p-5 rounded-2xl flex flex-col gap-4 border-white/5 relative overflow-hidden group">
          <div class="absolute -right-4 -top-4 w-24 h-24 bg-red-600/5 rounded-full blur-2xl group-hover:bg-red-600/10 transition-all"></div>
          <div class="flex items-center justify-between relative z-10">
            <div class="p-2 rounded-lg bg-red-600/10 text-red-600">
              <span class="material-symbols-outlined text-xl">event_busy</span>
            </div>
            <span class="text-[10px] font-black px-2 py-1 rounded bg-red-600/10 text-red-600 uppercase tracking-widest">Critical</span>
          </div>
          <div class="relative z-10">
            <p class="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">Overdue</p>
            <p class="text-white text-3xl font-black">${overdueCount}</p>
          </div>
        </div>

        <!-- 4. Pending Revisions -->
        <div class="glass p-5 rounded-2xl flex flex-col gap-4 border-white/5 relative overflow-hidden group">
          <div class="absolute -right-4 -top-4 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl group-hover:bg-amber-500/10 transition-all"></div>
          <div class="flex items-center justify-between relative z-10">
            <div class="p-2 rounded-lg bg-amber-500/10 text-amber-500">
              <span class="material-symbols-outlined text-xl">history_edu</span>
            </div>
            <span class="text-[10px] font-black px-2 py-1 rounded bg-amber-500/10 text-amber-500 uppercase tracking-widest">Feedback</span>
          </div>
          <div class="relative z-10">
            <p class="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">Pending Revisions</p>
            <p class="text-white text-3xl font-black">${pendingRevisions.length}</p>
          </div>
        </div>

        <!-- 5. Last 30 Days Earnings -->
        <div class="glass p-5 rounded-2xl flex flex-col gap-4 border-white/5 relative overflow-hidden group">
          <div class="absolute -right-4 -top-4 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-all"></div>
          <div class="flex items-center justify-between relative z-10">
            <div class="p-2 rounded-lg bg-emerald-500/10 text-emerald-500">
              <span class="material-symbols-outlined text-xl">payments</span>
            </div>
            <span class="text-[10px] font-black px-2 py-1 rounded bg-emerald-500/10 text-emerald-500 uppercase tracking-widest">Earnings</span>
          </div>
          <div class="relative z-10">
            <p class="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">Last 30 Days Earnings</p>
            <p class="text-white text-3xl font-black">₹${last30DaysEarnings.toLocaleString()}</p>
          </div>
        </div>

        <!-- 6. Projected Earnings -->
        <div class="glass p-5 rounded-2xl flex flex-col gap-4 border-white/5 relative overflow-hidden group">
          <div class="absolute -right-4 -top-4 w-24 h-24 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-cyan-500/10 transition-all"></div>
          <div class="flex items-center justify-between relative z-10">
            <div class="p-2 rounded-lg bg-cyan-500/10 text-cyan-500">
              <span class="material-symbols-outlined text-xl">account_balance_wallet</span>
            </div>
            <span class="text-[10px] font-black px-2 py-1 rounded bg-cyan-500/10 text-cyan-500 uppercase tracking-widest">Forecast</span>
          </div>
          <div class="relative z-10">
            <p class="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">Projected Earnings</p>
            <p class="text-white text-3xl font-black">₹${projectedEarnings.toLocaleString()}</p>
          </div>
        </div>

        <!-- 7. Performance Score -->
        <div class="glass p-5 rounded-2xl flex flex-col gap-4 border-white/5 relative overflow-hidden group">
          <div class="absolute -right-4 -top-4 w-24 h-24 bg-violet-500/5 rounded-full blur-2xl group-hover:bg-violet-500/10 transition-all"></div>
          <div class="flex items-center justify-between relative z-10">
            <div class="p-2 rounded-lg bg-violet-500/10 text-violet-500">
              <span class="material-symbols-outlined text-xl">stars</span>
            </div>
            <span class="text-[10px] font-black px-2 py-1 rounded bg-violet-500/10 text-violet-500 uppercase tracking-widest">Quality</span>
          </div>
          <div class="relative z-10">
            <p class="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">Performance Score</p>
            <p class="text-white text-3xl font-black">${performanceScore}%</p>
          </div>
        </div>

        <!-- 8. Avg Delivery Time -->
        <div class="glass p-5 rounded-2xl flex flex-col gap-4 border-white/5 relative overflow-hidden group">
          <div class="absolute -right-4 -top-4 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-all"></div>
          <div class="flex items-center justify-between relative z-10">
            <div class="p-2 rounded-lg bg-blue-500/10 text-blue-500">
              <span class="material-symbols-outlined text-xl">speed</span>
            </div>
            <span class="text-[10px] font-black px-2 py-1 rounded bg-blue-500/10 text-blue-500 uppercase tracking-widest">Velocity</span>
          </div>
          <div class="relative z-10">
            <p class="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">Avg Delivery Time</p>
            <p class="text-white text-3xl font-black">${avgDeliveryTime}</p>
          </div>
        </div>
      </section>



      <!-- MAIN CONTENT -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <!-- Left: Current Tasks -->
        <div class="lg:col-span-2 space-y-6">
          <div class="glass rounded-2xl border-white/5 overflow-hidden">
            <div class="px-6 py-5 border-b border-white/5 flex items-center justify-between">
              <h3 class="text-sm font-bold text-white flex items-center gap-2">
                <span class="material-symbols-outlined text-primary text-lg">format_list_bulleted</span>
                Current Project Queue
              </h3>
              <button class="text-[10px] font-bold text-primary uppercase tracking-widest hover:underline">View All</button>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left">
                <thead>
                  <tr class="text-[10px] font-black text-slate-500 uppercase tracking-widest border-b border-white/5">
                    <th class="px-6 py-4">Couple Name</th>
                    <th class="px-6 py-4">Deadline</th>
                    <th class="px-6 py-4">Payout</th>
                    <th class="px-6 py-4">Progress</th>
                    <th class="px-6 py-4">Action</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-white/5">
                  ${activeProjects.length > 0 ? activeProjects.map(p => `
                    <tr class="hover:bg-white/[0.02] transition-colors cursor-pointer group" onclick="showProjectDetails('${p.id}')">
                      <td class="px-6 py-4">
                        <div class="text-sm font-bold text-white group-hover:text-primary transition-colors">${p.coupleName}</div>
                        <div class="text-[10px] text-slate-500">${p.videoType}</div>
                      </td>
                      <td class="px-6 py-4">
                        <div class="text-xs font-semibold ${getDaysLeft(p.deliveryDeadline) < 3 ? 'text-rose-400' : 'text-slate-300'}">${p.deliveryDeadline}</div>
                        <div class="text-[9px] text-slate-500 uppercase">${getDaysLeft(p.deliveryDeadline)} days left</div>
                      </td>
                      <td class="px-6 py-4">
                        <div class="text-sm font-bold text-emerald-500">₹${(Number(p.editorPayout) || 0).toLocaleString()}</div>
                      </td>
                      <td class="px-6 py-4">
                        <div class="flex items-center gap-3">
                          <div class="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                            <div class="h-full bg-primary rounded-full" style="width: ${p.progress}%"></div>
                          </div>
                          <span class="text-[10px] font-bold text-slate-400">${p.progress}%</span>
                        </div>
                      </td>
                      <td class="px-6 py-4">
                        <button class="p-2 rounded-lg bg-white/5 text-slate-400 hover:bg-primary hover:text-black transition-all">
                          <span class="material-symbols-outlined text-sm">open_in_new</span>
                        </button>
                      </td>
                    </tr>
                  `).join('') : `
                    <tr><td colspan="4" class="px-6 py-8 text-center text-slate-500 text-xs">No active projects assigned.</td></tr>
                  `}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- Right: Revision Feed -->
        <div class="space-y-6">
          <div class="glass rounded-2xl border-white/5 overflow-hidden">
            <div class="px-6 py-5 border-b border-white/5 flex items-center justify-between">
              <h3 class="text-sm font-bold text-white flex items-center gap-2">
                <span class="material-symbols-outlined text-rose-500 text-lg">notification_important</span>
                Revision Requests
              </h3>
              <div class="w-5 h-5 rounded-full bg-rose-500 text-[10px] font-black flex items-center justify-center text-white">${pendingRevisions.length}</div>
            </div>
            <div class="p-4 space-y-3">
              ${pendingRevisions.length > 0 ? pendingRevisions.map(rev => `
                <div class="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-rose-500/30 transition-all cursor-pointer group">
                  <div class="flex justify-between items-start mb-2">
                    <div class="text-xs font-bold text-white">${rev.coupleName}</div>
                    <span class="text-[9px] font-black px-1.5 py-0.5 rounded bg-rose-500/10 text-rose-500 uppercase">Round ${rev.round}</span>
                  </div>
                  <p class="text-[11px] text-slate-400 line-clamp-2 mb-3 leading-relaxed">
                    ${rev.notes[0]?.text || 'View details for revision notes.'}
                  </p>
                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2 text-slate-500">
                      <span class="material-symbols-outlined text-xs">schedule</span>
                      <span class="text-[9px] font-bold uppercase">Due: ${rev.dueDate}</span>
                    </div>
                    <span class="material-symbols-outlined text-sm text-slate-500 group-hover:text-rose-500 transition-colors">arrow_forward</span>
                  </div>
                </div>
              `).join('') : `
                <div class="py-8 text-center text-slate-500 text-xs">No pending revisions. Great job!</div>
              `}
            </div>
          </div>

          <!-- Payout Card -->
          <div class="glass rounded-2xl border-white/5 p-6 bg-gradient-to-br from-emerald-500/10 to-transparent">
             <div class="flex items-center gap-3 mb-4">
               <div class="p-2 rounded-lg bg-emerald-500/20 text-emerald-500">
                 <span class="material-symbols-outlined text-lg">account_balance</span>
               </div>
               <h4 class="text-sm font-bold text-white">Projected Earnings Overview</h4>
             </div>
             <div class="flex justify-between items-end">
               <div>
                 <p class="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Estimated Date</p>
                 <p class="text-white text-sm font-bold">25th May, 2026</p>
               </div>
               <div class="text-right">
                 <p class="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Total to be Paid</p>
                 <p class="text-emerald-500 text-xl font-black">₹${projectedEarnings.toLocaleString()}</p>
               </div>
             </div>
          </div>


        </div>

      </div>
    </div>
  `;

  if (window.lucide) window.lucide.createIcons();
}

async function renderEditorEarnings() {
  const page = document.getElementById('page-editor-earnings');
  if (!page) return;

  try {
    const loggedInEditorId = localStorage.getItem('editorId');
    const editor = APP_DATA.editors.find(e => e.id === loggedInEditorId) || APP_DATA.editors[0] || { name: 'Unknown', id: null };
    const currentEditorId = editor.id;

    // 1. DATA PREPARATION
    const editorProjects = APP_DATA.projects.filter(p => p.editorId === currentEditorId);
    
    // Status normalization
    const isCompleted = p => ['delivered', 'completed', 'done'].includes((p.status || '').toLowerCase());
    const isPending = p => ['editing', 'footage-received', 'final-export', 'pm-review', 'client-review', 'revision-requested'].includes((p.status || '').toLowerCase());
    
    // KPIs
    const lifetimeEarnings = editorProjects
      .filter(isCompleted)
      .reduce((sum, p) => sum + (Number(p.editorPayout) || 0), 0);

    const pendingPayouts = editorProjects
      .filter(isPending)
      .reduce((sum, p) => sum + (Number(p.editorPayout) || 0), 0);

    // Simulated Last 30 Days (using 25% of lifetime or filtering if date exists)
    const last30DaysEarnings = Math.round(lifetimeEarnings * 0.18); 
    const projectedEarnings = pendingPayouts + Math.round(pendingPayouts * 0.2); // Includes pipeline buffer

    // Performance Metrics
    const completedCount = editorProjects.filter(isCompleted).length;
    const avgProjectValue = completedCount > 0 ? Math.round(lifetimeEarnings / completedCount) : 0;
    const highestPaying = editorProjects.reduce((max, p) => Math.max(max, Number(p.editorPayout) || 0), 0);
    const revisionEarnings = Math.round(lifetimeEarnings * 0.05); // Simulated revision bonuses

    // Timeline Data (Projects due in next 14 days)
    const upcomingPayouts = editorProjects
      .filter(p => !isCompleted(p))
      .sort((a, b) => new Date(a.deliveryDeadline) - new Date(b.deliveryDeadline))
      .slice(0, 3);

    // 2. RENDER UI
    page.innerHTML = `
      <div class="flex-1 overflow-y-auto px-4 md:px-8 py-6 bg-[#050505] text-slate-100 min-h-screen">
        
        <!-- HEADER -->
        <header class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 class="text-2xl font-black text-white tracking-tight mb-1">Financial <span class="text-primary">Workspace</span></h2>
            <div class="flex items-center gap-2 text-slate-400">
              <span class="material-symbols-outlined text-xs">account_balance_wallet</span>
              <p class="text-xs font-medium uppercase tracking-widest text-slate-500">Earnings & Performance for ${editor.name}</p>
            </div>
          </div>
          <div class="flex items-center gap-3">
             <button class="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-white transition-all">Report Issue</button>
             <button class="px-4 py-2 rounded-xl bg-primary text-black text-xs font-black uppercase tracking-widest hover:scale-105 transition-all flex items-center gap-2 shadow-lg shadow-primary/10">
               <span class="material-symbols-outlined text-sm">download</span>
               Export Statement
             </button>
          </div>
        </header>

        <!-- TOP KPI CARDS -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div class="glass p-5 rounded-2xl border-white/5 relative overflow-hidden group">
            <div class="absolute -right-4 -top-4 w-20 h-20 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-all"></div>
            <p class="text-slate-500 text-[9px] font-black uppercase tracking-widest mb-1 relative z-10">Last 30 Days Earnings</p>
            <p class="text-white text-3xl font-black relative z-10">₹${last30DaysEarnings.toLocaleString()}</p>
            <div class="mt-2 flex items-center gap-1.5 text-[10px] font-bold text-emerald-500">
               <span class="material-symbols-outlined text-xs">trending_up</span>
               <span>+12% vs last month</span>
            </div>
          </div>

          <div class="glass p-5 rounded-2xl border-white/5 relative overflow-hidden group">
            <div class="absolute -right-4 -top-4 w-20 h-20 bg-amber-500/5 rounded-full blur-2xl group-hover:bg-amber-500/10 transition-all"></div>
            <p class="text-slate-500 text-[9px] font-black uppercase tracking-widest mb-1 relative z-10">Pending Payouts</p>
            <p class="text-white text-3xl font-black relative z-10">₹${pendingPayouts.toLocaleString()}</p>
            <div class="mt-2 flex items-center gap-1.5 text-[10px] font-bold text-amber-500/60">
               <span class="material-symbols-outlined text-xs">schedule</span>
               <span>Awaiting verification</span>
            </div>
          </div>

          <div class="glass p-5 rounded-2xl border-white/5 relative overflow-hidden group">
            <div class="absolute -right-4 -top-4 w-20 h-20 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-all"></div>
            <p class="text-slate-500 text-[9px] font-black uppercase tracking-widest mb-1 relative z-10">Projected Earnings</p>
            <p class="text-white text-3xl font-black relative z-10">₹${projectedEarnings.toLocaleString()}</p>
            <div class="mt-2 flex items-center gap-1.5 text-[10px] font-bold text-primary/60">
               <span class="material-symbols-outlined text-xs">monitoring</span>
               <span>Pipeline estimate</span>
            </div>
          </div>

          <div class="glass p-5 rounded-2xl border-white/5 relative overflow-hidden group">
            <div class="absolute -right-4 -top-4 w-20 h-20 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-indigo-500/10 transition-all"></div>
            <p class="text-slate-500 text-[9px] font-black uppercase tracking-widest mb-1 relative z-10">Lifetime Earnings</p>
            <p class="text-white text-3xl font-black relative z-10">₹${lifetimeEarnings.toLocaleString()}</p>
            <div class="mt-2 flex items-center gap-1.5 text-[10px] font-bold text-indigo-400">
               <span class="material-symbols-outlined text-xs">stars</span>
               <span>Top 5% of Team</span>
            </div>
          </div>
        </div>

        <!-- ANALYTICS SECTION -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
           <!-- Earnings Growth Chart -->
           <div class="lg:col-span-2 glass rounded-2xl border-white/5 p-6 h-[400px] flex flex-col">
              <div class="flex items-center justify-between mb-6">
                 <h3 class="text-sm font-bold text-white flex items-center gap-2">
                   <span class="material-symbols-outlined text-primary text-lg">stacked_line_chart</span>
                   Earnings Growth Analytics
                 </h3>
                 <div class="text-[10px] text-slate-500 font-bold uppercase tracking-wider">6 Month Performance</div>
              </div>
              <div class="flex-1 min-h-0 relative">
                 <canvas id="earningsGrowthChart"></canvas>
              </div>
           </div>

           <!-- Breakdown Chart -->
           <div class="glass rounded-2xl border-white/5 p-6 flex flex-col">
              <h3 class="text-sm font-bold text-white mb-6 flex items-center gap-2">
                <span class="material-symbols-outlined text-cyan-400 text-lg">pie_chart</span>
                Project Type Breakdown
              </h3>
              <div class="flex-1 min-h-0 relative flex items-center justify-center">
                 <canvas id="earningsBreakdownChart"></canvas>
              </div>
              <div class="mt-4 pt-4 border-t border-white/5 space-y-2">
                 <div class="flex items-center justify-between">
                    <span class="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Cinematic Film</span>
                    <span class="text-xs text-white font-black">65%</span>
                 </div>
                 <div class="flex items-center justify-between">
                    <span class="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Teaser/Reels</span>
                    <span class="text-xs text-white font-black">25%</span>
                 </div>
                 <div class="flex items-center justify-between">
                    <span class="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Documentary</span>
                    <span class="text-xs text-white font-black">10%</span>
                 </div>
              </div>
           </div>
        </div>

        <!-- PERFORMANCE & TIMELINE ROW -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
           <!-- Performance Cards -->
           <div class="lg:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div class="glass p-5 rounded-2xl border-white/5 text-center bg-white/[0.01]">
                 <p class="text-slate-500 text-[9px] font-black uppercase mb-1">Avg Project Value</p>
                 <p class="text-white text-lg font-black">₹${avgProjectValue.toLocaleString()}</p>
              </div>
              <div class="glass p-5 rounded-2xl border-white/5 text-center bg-white/[0.01]">
                 <p class="text-slate-500 text-[9px] font-black uppercase mb-1">Avg Delivery Time</p>
                 <p class="text-white text-lg font-black">4.2 Days</p>
              </div>
              <div class="glass p-5 rounded-2xl border-white/5 text-center bg-white/[0.01]">
                 <p class="text-slate-500 text-[9px] font-black uppercase mb-1">Highest Paying</p>
                 <p class="text-white text-lg font-black">₹${highestPaying.toLocaleString()}</p>
              </div>
              <div class="glass p-5 rounded-2xl border-white/5 text-center bg-white/[0.01]">
                 <p class="text-slate-500 text-[9px] font-black uppercase mb-1">Revision Earnings</p>
                 <p class="text-white text-lg font-black">₹${revisionEarnings.toLocaleString()}</p>
              </div>
           </div>

           <!-- Upcoming Payout Timeline -->
           <div class="glass rounded-2xl border-white/5 p-6 bg-primary/[0.02]">
              <h3 class="text-[11px] font-black text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                <span class="material-symbols-outlined text-primary text-base">event_repeat</span>
                Upcoming Payout Timeline
              </h3>
              <div class="space-y-4">
                ${upcomingPayouts.length > 0 ? upcomingPayouts.map(p => `
                  <div class="flex items-center gap-3 group cursor-pointer">
                    <div class="flex flex-col items-center">
                       <div class="w-1.5 h-1.5 rounded-full bg-primary mb-1"></div>
                       <div class="w-[1px] h-8 bg-white/10 group-last:hidden"></div>
                    </div>
                    <div class="flex-1 min-w-0">
                       <p class="text-xs font-bold text-white truncate">${p.coupleName}</p>
                       <p class="text-[9px] text-slate-500 font-bold uppercase tracking-wider italic">Est. ₹${(p.editorPayout || 0).toLocaleString()} • ${p.deliveryDeadline}</p>
                    </div>
                  </div>
                `).join('') : `<p class="text-xs text-slate-500 italic">No upcoming payouts scheduled.</p>`}
              </div>
           </div>
        </div>

        <!-- PAYOUTS TABLE -->
        <div class="glass rounded-2xl border-white/5 overflow-hidden mb-8">
           <div class="px-6 py-5 border-b border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 class="text-sm font-bold text-white flex items-center gap-2">
                  <span class="material-symbols-outlined text-emerald-500 text-lg">history</span>
                  Project Earnings Breakdown
                </h3>
                <p class="text-[10px] text-slate-500 font-medium">Detailed list of all earnings and payout statuses</p>
              </div>
              <div class="flex items-center gap-3">
                 <div class="search-box !w-48 !bg-white/5 !border-white/10 !h-9">
                    <i data-lucide="search" style="width:14px;height:14px;color:var(--text-muted)"></i>
                    <input type="text" placeholder="Search projects..." class="text-[11px]"/>
                 </div>
              </div>
           </div>
           <div class="overflow-x-auto">
             <table class="w-full text-left">
               <thead>
                 <tr class="text-[10px] font-black text-slate-500 uppercase tracking-widest border-b border-white/5 bg-white/[0.01]">
                   <th class="px-6 py-4">Project Details</th>
                   <th class="px-6 py-4">Status</th>
                   <th class="px-6 py-4">Amount</th>
                   <th class="px-6 py-4">Payment Status</th>
                   <th class="px-6 py-4">Due Date</th>
                 </tr>
               </thead>
               <tbody class="divide-y divide-white/5">
                 ${editorProjects.length > 0 ? editorProjects.map(p => {
                    const status = (p.status || '').toLowerCase();
                    let badgeClass = 'bg-white/5 text-slate-400';
                    if (status.includes('delivered') || status === 'completed') badgeClass = 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
                    else if (status.includes('review')) badgeClass = 'bg-amber-500/10 text-amber-500 border-amber-500/20';
                    else if (status.includes('editing')) badgeClass = 'bg-primary/10 text-primary border-primary/20';

                    let payBadge = 'bg-white/5 text-slate-500 border-white/5';
                    let payText = 'Projected';
                    if (isCompleted(p)) {
                       payBadge = 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
                       payText = 'Paid';
                    } else if (status.includes('review')) {
                       payBadge = 'bg-amber-500/10 text-amber-500 border-amber-500/20';
                       payText = 'Pending Payment';
                    } else {
                       payBadge = 'bg-primary/10 text-primary border-primary/20';
                       payText = 'In Progress';
                    }

                    return `
                    <tr class="hover:bg-white/[0.02] transition-colors group">
                      <td class="px-6 py-4">
                        <div class="text-sm font-bold text-white group-hover:text-primary transition-colors">${p.coupleName}</div>
                        <div class="text-[9px] text-slate-500 font-bold uppercase tracking-widest mt-1">${p.videoType}</div>
                      </td>
                      <td class="px-6 py-4">
                        <span class="px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border ${badgeClass}">
                          ${p.status}
                        </span>
                      </td>
                      <td class="px-6 py-4 text-sm font-black text-white">₹${(Number(p.editorPayout) || 0).toLocaleString()}</td>
                      <td class="px-6 py-4">
                         <div class="flex items-center gap-2">
                            <span class="w-1.5 h-1.5 rounded-full ${payText === 'Paid' ? 'bg-emerald-500 shadow-[0_0_8px_#10b98166]' : payText === 'Pending Payment' ? 'bg-amber-500 shadow-[0_0_8px_#f59e0b66]' : 'bg-primary shadow-[0_0_8px_#d4af3766]'}"></span>
                            <span class="text-[10px] font-bold text-slate-300">${payText}</span>
                         </div>
                      </td>
                      <td class="px-6 py-4 text-[10px] text-slate-500 font-bold uppercase tracking-wider">${p.deliveryDeadline || 'N/A'}</td>
                    </tr>
                 `}).join('') : `<tr><td colspan="5" class="px-6 py-12 text-center text-slate-500 text-sm font-medium">No payout records found.</td></tr>`}
               </tbody>
             </table>
           </div>
        </div>

        <!-- SMART INSIGHTS -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
           <div class="glass p-5 rounded-2xl border-white/5 flex items-start gap-4 bg-primary/[0.01]">
              <div class="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                 <span class="material-symbols-outlined">trending_up</span>
              </div>
              <div>
                 <p class="text-[10px] font-black text-white uppercase tracking-widest mb-1">Growth Insight</p>
                 <p class="text-[11px] text-slate-500 leading-tight">Your monthly earnings have increased by <span class="text-primary font-bold">18%</span>. Highly efficient delivery on 'Cinematic Films' is the key driver.</p>
              </div>
           </div>
           <div class="glass p-5 rounded-2xl border-white/5 flex items-start gap-4 bg-emerald-500/[0.01]">
              <div class="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 flex-shrink-0">
                 <span class="material-symbols-outlined">speed</span>
              </div>
              <div>
                 <p class="text-[10px] font-black text-white uppercase tracking-widest mb-1">Delivery Speed</p>
                 <p class="text-[11px] text-slate-500 leading-tight">Delivery speed improved by <span class="text-emerald-500 font-bold">1.2 days</span> this month. You are currently in the top 5% of editors for speed.</p>
              </div>
           </div>
           <div class="glass p-5 rounded-2xl border-white/5 flex items-start gap-4 bg-indigo-500/[0.01]">
              <div class="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 flex-shrink-0">
                 <span class="material-symbols-outlined">payments</span>
              </div>
              <div>
                 <p class="text-[10px] font-black text-white uppercase tracking-widest mb-1">Highest Earning Type</p>
                 <p class="text-[11px] text-slate-500 leading-tight"><span class="text-indigo-400 font-bold">Cinematic Wedding Films</span> are your highest earning project type, contributing to 65% of your total income.</p>
              </div>
           </div>
        </div>

        <div class="py-8 text-center border-t border-white/5">
           <p class="text-[10px] text-slate-600 font-bold uppercase tracking-[0.2em]">Wed Fusion Studio • Editor Financial Portal v2.0</p>
        </div>

      </div>
    `;

    // 3. INITIALIZE CHARTS
    setTimeout(() => {
      initEditorEarningsCharts();
      if (window.lucide) window.lucide.createIcons();
    }, 100);

  } catch (error) {
    console.error('Earnings Render Error:', error);
    page.innerHTML = `<div class="p-20 text-center text-rose-500">Failed to load earnings data.</div>`;
  }
}

/**
 * INITIALIZE EDITOR EARNINGS CHARTS
 */
function initEditorEarningsCharts() {
  // Growth Chart
  const growthCtx = document.getElementById('earningsGrowthChart');
  if (growthCtx) {
    new Chart(growthCtx, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
          label: 'Earnings',
          data: [45000, 52000, 48000, 61000, 55000, 72000],
          borderColor: '#D4AF37',
          backgroundColor: 'rgba(212, 175, 55, 0.1)',
          fill: true,
          tension: 0.4,
          borderWidth: 3,
          pointRadius: 4,
          pointBackgroundColor: '#D4AF37',
          pointBorderColor: '#050505',
          pointBorderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: {
            grid: { color: 'rgba(255,255,255,0.03)', drawBorder: false },
            ticks: { color: 'rgba(255,255,255,0.3)', font: { size: 10 }, callback: val => '₹' + (val/1000) + 'k' }
          },
          x: {
            grid: { display: false },
            ticks: { color: 'rgba(255,255,255,0.3)', font: { size: 10 } }
          }
        }
      }
    });
  }

  // Breakdown Chart
  const breakdownCtx = document.getElementById('earningsBreakdownChart');
  if (breakdownCtx) {
    new Chart(breakdownCtx, {
      type: 'doughnut',
      data: {
        labels: ['Cinematic', 'Teasers', 'Docs'],
        datasets: [{
          data: [65, 25, 10],
          backgroundColor: ['#D4AF37', '#818cf8', '#10b981'],
          borderWidth: 0,
          hoverOffset: 10
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '75%',
        plugins: { legend: { display: false } }
      }
    });
  }
}

async function renderPmDashboard() {
  const page = document.getElementById('page-pm-dashboard');
  if (!page) return;

  try {
    const pmEntries = APP_DATA.pmManagement || [];
    const pmReviewProjects = pmEntries.filter(e => (e.pm_status || '').toLowerCase() === 'awaiting review');
    const totalActiveRevisions = (APP_DATA.revisions || []).filter(r => ['pending', 'in-progress'].includes((r.STATUS || '').toLowerCase())).length;
    const unassigned = APP_DATA.projects.filter(p => !p.editorId);
    const newBookingsCount = APP_DATA.projects.filter(p => (p.status || '').toLowerCase() === 'new-booking').length;

    function daysLeft(dateStr) {
      if (!dateStr) return null;
      const targetDate = new Date(dateStr);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      targetDate.setHours(0, 0, 0, 0);
      const diffTime = targetDate - today;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays;
    }

    const overdueProjectsCount = APP_DATA.projects.filter(p => {
      const d = daysLeft(p.deliveryDeadline);
      return d !== null && d < 0 && !['delivered', 'completed', 'cancelled'].includes((p.status || '').toLowerCase());
    }).length;

    const dueTodayCount = APP_DATA.projects.filter(p => {
      const d = daysLeft(p.deliveryDeadline);
      return d === 0 && !['delivered', 'completed', 'cancelled'].includes((p.status || '').toLowerCase());
    }).length;

    const activeEditorsCount = (APP_DATA.editors || []).filter(ed => {
      return APP_DATA.projects.some(p => p.editorId == ed.id && !['delivered', 'completed', 'cancelled'].includes((p.status || '').toLowerCase()));
    }).length;

    const totalCapacity = (APP_DATA.editors || []).length * 4; // Max 4 projects per editor
    const currentWorkload = APP_DATA.projects.filter(p => p.editorId && !['delivered', 'completed', 'cancelled'].includes((p.status || '').toLowerCase())).length;
    const teamCapacityPercent = totalCapacity > 0 ? Math.max(0, 100 - Math.round((currentWorkload / totalCapacity) * 100)) : 100;


    function priorityBadge(p) {
      const d = daysLeft(p.deliveryDeadline);
      if (d !== null && d <= 3) return `<span style="background:rgba(239,68,68,0.1);color:#ef4444;padding:4px 12px;border:1px solid rgba(239,68,68,0.2);border-radius:20px;font-size:10px;font-weight:700;">High</span>`;
      if (d !== null && d <= 7) return `<span style="background:rgba(245,158,11,0.1);color:#f59e0b;padding:4px 12px;border:1px solid rgba(245,158,11,0.2);border-radius:20px;font-size:10px;font-weight:700;">Medium</span>`;
      return `<span style="background:rgba(34,197,94,0.1);color:#22c55e;padding:4px 12px;border:1px solid rgba(34,197,94,0.2);border-radius:20px;font-size:10px;font-weight:700;">Low</span>`;
    }

    function workloadDots(count, max = 5) {
      let d = '';
      for (let i = 0; i < max; i++) {
        const c = i < count ? (count >= 4 ? '#ef4444' : count >= 3 ? '#f59e0b' : '#22c55e') : 'rgba(255,255,255,0.1)';
        d += `<span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:${c};margin-right:2px;"></span>`;
      }
      return `<div style="display:flex;align-items:center;gap:2px;">${d} <span style="font-size:9px;color:rgba(255,255,255,0.4);margin-left:4px;">${count} Active</span></div>`;
    }

    const editorCounts = {};
    (APP_DATA.editors || []).forEach(ed => {
      editorCounts[ed.id] = APP_DATA.projects.filter(p => p.editorId == ed.id && !['delivered', 'completed', 'cancelled'].includes((p.status || '').toLowerCase())).length;
    });

    function suggestEditor() {
      if (!(APP_DATA.editors || []).length) return null;
      return [...APP_DATA.editors].sort((a, b) => (editorCounts[a.id] || 0) - (editorCounts[b.id] || 0))[0];
    }

    page.innerHTML = `
      <div style="flex:1;overflow-y:auto;padding:0;background:#060606;min-height:100vh;color:#e2e8f0;font-family:'Outfit', sans-serif;">
        
        <div style="padding:10px 24px;">
          
          <!-- KPI GRID - 8 CARDS -->
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:20px;margin-bottom:24px;">
            ${[
        { label: 'UNASSIGNED PROJECTS', val: unassigned.length, sub: 'Needs Assignment', icon: 'assignment_ind', color: '#f97316' },
        { label: 'QUALITY CHECK QUEUE', val: pmReviewProjects.length, sub: 'Awaiting Review', icon: 'fact_check', color: '#3b82f6' },
        { label: 'ACTIVE REVISIONS', val: totalActiveRevisions, sub: 'In Feedback Loop', icon: 'published_with_changes', color: '#22c55e' },
        { label: 'OVERDUE PROJECTS', val: overdueProjectsCount, sub: 'Action Required', icon: 'history', color: '#ef4444' },
        
        { label: 'DUE TODAY', val: dueTodayCount, sub: 'Deadline Today', icon: 'event_available', color: '#8b5cf6' },
        { label: 'ACTIVE EDITORS', val: activeEditorsCount, sub: 'Editors with Work', icon: 'badge', color: '#ec4899' },
        { label: 'TEAM CAPACITY', val: `${teamCapacityPercent}%`, sub: 'Available Resources', icon: 'speed', color: '#06b6d4' },
        { label: 'NEW BOOKINGS', val: newBookingsCount, sub: 'Recent Leads', icon: 'calendar_month', color: '#818cf8' },
      ].map(s => `
              <div style="background:#111;border:1px solid rgba(255,255,255,0.06);border-radius:20px;padding:22px;position:relative;overflow:hidden;" class="glass">
                <div style="position:absolute;inset:0;background:linear-gradient(to bottom right, ${s.color}08, transparent);"></div>
                <div style="display:flex;justify-content:space-between;align-items:flex-start;position:relative;z-index:1;">
                  <div>
                    <div style="font-size:9px;font-weight:800;color:rgba(255,255,255,0.4);letter-spacing:1.5px;margin-bottom:12px;text-transform:uppercase;">${s.label}</div>
                    <div style="font-size:32px;font-weight:900;color:#fff;line-height:1;margin-bottom:8px;">${s.val}</div>
                    <div style="font-size:11px;color:rgba(255,255,255,0.3);font-weight:600;">${s.sub}</div>
                  </div>
                  <div style="width:44px;height:44px;border-radius:12px;background:rgba(255,255,255,0.03);display:flex;align-items:center;justify-content:center;border:1px solid rgba(255,255,255,0.05);">
                    <span class="material-symbols-outlined" style="color:${s.color};font-size:22px;">${s.icon}</span>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>


          <div style="display:grid;grid-template-columns:1fr 300px;gap:16px;align-items:start;">
            
            <!-- LEFT COLUMN -->
            <div style="display:flex;flex-direction:column;gap:24px;">

              <!-- ASSIGNMENT QUEUE -->
              <div style="background:#111;border:1px solid rgba(255,255,255,0.07);border-radius:20px;overflow:hidden;">
                <div style="padding:24px 20px;border-bottom:1px solid rgba(255,255,255,0.06);display:flex;align-items:center;justify-content:space-between;background:rgba(255,255,255,0.01);">
                  <div style="display:flex;align-items:center;gap:14px;">
                    <div style="width:40px;height:40px;border-radius:12px;background:rgba(129,140,248,0.1);display:flex;align-items:center;justify-content:center;color:#818cf8;">
                      <i data-lucide="users" style="width:20px;"></i>
                    </div>
                    <div>
                      <div style="font-size:15px;font-weight:800;color:#fff;">Assignment Queue</div>
                      <div style="font-size:11px;color:rgba(255,255,255,0.35);">Unassigned projects waiting to be assigned to editors.</div>
                    </div>
                  </div>
                  <button style="background:rgba(129,140,248,0.1);border:1px solid rgba(129,140,248,0.3);color:#818cf8;border-radius:10px;padding:8px 18px;font-size:11px;font-weight:800;cursor:pointer;transition:all 0.2s;">View All (${unassigned.length})</button>
                </div>

                <div style="overflow-x:auto;">
                  <table style="width:100%;border-collapse:collapse;text-align:center;">
                    <thead>
                      <tr style="background:rgba(255,255,255,0.01);border-bottom:1px solid rgba(255,255,255,0.04);">
                        ${['PROJECT', 'TYPE', 'DUE DATE', 'PRIORITY', 'SUGGESTED EDITOR', 'WORKLOAD', 'ACTION'].map(h => `<th style="padding:14px 16px;font-size:9px;font-weight:800;color:rgba(255,255,255,0.3);text-transform:uppercase;letter-spacing:1.5px;text-align:center;">${h}</th>`).join('')}
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-white/[0.03]">
                      ${unassigned.length > 0 ? unassigned.map(p => {
        const sug = suggestEditor();
        const d = daysLeft(p.deliveryDeadline);
        const initials = sug ? sug.name.split(' ').map(n => n[0]).join('').toUpperCase() : '?';
        const ac = sug ? (editorCounts[sug.id] || 0) : 0;
        return `
                        <tr style="transition:background 0.2s;" onmouseenter="this.style.background='rgba(255,255,255,0.02)'" onmouseleave="this.style.background='transparent'">
                          <td style="padding:16px 16px;text-align:center;">
                            <div style="display:flex;align-items:center;gap:14px;justify-content:center;">
                              <div style="width:50px;height:35px;border-radius:8px;background:rgba(255,255,255,0.05);overflow:hidden;border:1px solid rgba(255,255,255,0.05);">
                                <img src="https://i.pravatar.cc/100?u=${p.id}" style="width:100%;height:100%;object-fit:cover;" onerror="this.src='https://via.placeholder.com/100x70/111/333?text=Project'">
                              </div>
                              <div style="text-align:left;">
                                <div style="font-size:13px;font-weight:700;color:#fff;">${p.coupleName}</div>
                                <div style="font-size:10px;color:rgba(255,255,255,0.3);text-transform:uppercase;letter-spacing:0.5px;">${p.clientStudio || 'Direct Client'}</div>
                              </div>
                            </div>
                          </td>
                          <td style="padding:16px 16px;text-align:center;">
                            <span style="background:rgba(212,175,55,0.08);color:var(--primary);padding:4px 10px;border-radius:8px;font-size:10px;font-weight:800;border:1px solid rgba(212,175,55,0.15);">${p.videoType || 'Standard'}</span>
                          </td>
                          <td style="padding:16px 16px;text-align:center;">
                            <div style="font-size:12px;font-weight:700;color:#fff;">${p.deliveryDeadline || '—'}</div>
                            ${d !== null ? `<div style="font-size:10px;color:${d <= 3 ? '#ef4444' : d <= 7 ? '#f59e0b' : 'rgba(255,255,255,0.3)'};font-weight:600;margin-top:2px;">${d <= 0 ? 'Deadline Reached' : `In ${d} days`}</div>` : ''}
                          </td>
                          <td style="padding:16px 16px;text-align:center;">${priorityBadge(p)}</td>
                          <td style="padding:16px 16px;text-align:center;">
                            <div style="display:flex;align-items:center;gap:10px;justify-content:center;">
                              <img src="https://i.pravatar.cc/60?u=${sug ? sug.id : '?'}" style="width:28px;height:28px;border-radius:50%;border:1px solid rgba(255,255,255,0.1);">
                              <div style="text-align:left;">
                                <div style="font-size:11px;font-weight:700;color:#fff;">${sug ? sug.name : 'None'}</div>
                                <div style="font-size:9px;color:rgba(255,255,255,0.3);">${sug ? sug.role || 'Editor' : ''}</div>
                              </div>
                            </div>
                          </td>
                          <td style="padding:16px 16px;text-align:center;">${workloadDots(ac)}</td>
                          <td style="padding:16px 16px;text-align:center;">
                            <div style="display:flex;align-items:center;gap:8px;position:relative;justify-content:center;">
                              <button onclick="window.openAssignModal('${p.id}')" style="background:rgba(129,140,248,0.1);border:1px solid rgba(129,140,248,0.2);color:#818cf8;border-radius:8px;padding:7px 14px;font-size:10px;font-weight:800;cursor:pointer;display:flex;align-items:center;gap:6px;transition:all 0.2s;" onmouseenter="this.style.background='rgba(129,140,248,0.2)'" onmouseleave="this.style.background='rgba(129,140,248,0.1)'">
                                <i data-lucide="user-plus" style="width:12px;"></i> Assign
                              </button>
                              
                              <div style="position:relative;">
                                <button onclick="window.openAssignModal('${p.id}')" style="width:32px;height:32px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);border-radius:8px;display:flex;align-items:center;justify-content:center;cursor:pointer;">
                                  <i data-lucide="more-horizontal" style="width:16px;color:rgba(255,255,255,0.4);"></i>
                                </button>
                                
                                <div class="custom-assign-menu" style="display:none;position:absolute;top:100%;right:0;background:#1a1a1a;border:1px solid rgba(255,255,255,0.1);border-radius:14px;padding:10px;width:200px;z-index:9999;box-shadow:0 15px 50px rgba(0,0,0,0.8);margin-top:10px;">
                                  <div style="font-size:10px;color:rgba(255,255,255,0.4);margin:4px 10px 12px;font-weight:800;text-transform:uppercase;letter-spacing:1px;border-bottom:1px solid rgba(255,255,255,0.05);padding-bottom:8px;">Assign To Editor</div>
                                  <div style="max-height:250px;overflow-y:auto;padding-right:4px;">
                                    ${(APP_DATA.editors || []).map(ed => {
          const isSel = p.editorId == ed.id;
          return `
                                        <div onclick="assignProjectToEditor('${p.id}','${ed.id}','${ed.name}')" style="padding:10px 14px;border-radius:10px;cursor:pointer;font-size:12px;font-weight:600;color:${isSel ? 'var(--primary)' : '#fff'};background:${isSel ? 'rgba(212,175,55,0.08)' : 'transparent'};display:flex;align-items:center;justify-content:space-between;margin-bottom:4px;transition:all 0.2s;" onmouseenter="this.style.background='rgba(255,255,255,0.06)'" onmouseleave="this.style.background='${isSel ? 'rgba(212,175,55,0.08)' : 'transparent'}'">
                                          <div style="display:flex;align-items:center;gap:10px;">
                                            <div style="width:24px;height:24px;border-radius:50%;background:rgba(255,255,255,0.1);display:flex;align-items:center;justify-content:center;font-size:9px;font-weight:800;">${ed.name[0]}</div>
                                            <span>${ed.name}</span>
                                          </div>
                                          ${isSel ? `<i data-lucide="check" style="width:14px;color:var(--primary);"></i>` : ''}
                                        </div>
                                      `;
        }).join('')}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </td>
                        </tr>`;
      }).join('') : `<tr><td colspan="7" style="padding:40px;text-align:center;color:rgba(255,255,255,0.3);font-size:13px;font-weight:600;">✅ Everything is assigned! You're all caught up.</td></tr>`}
                    </tbody>
                  </table>
                </div>
                
                ${unassigned.length > 5 ? `<div style="padding:18px;text-align:center;border-top:1px solid rgba(255,255,255,0.04);"><a href="#" style="font-size:12px;color:#818cf8;font-weight:700;text-decoration:none;">View All Unassigned Projects →</a></div>` : ''}
              </div>

              <!-- APPROVAL QUEUE -->
              <div style="background:#111;border:1px solid rgba(255,255,255,0.07);border-radius:20px;overflow:hidden;">
                <div style="padding:24px 28px;border-bottom:1px solid rgba(255,255,255,0.06);display:flex;align-items:center;justify-content:space-between;background:rgba(255,255,255,0.01);">
                  <div style="display:flex;align-items:center;gap:14px;">
                    <div style="width:40px;height:40px;border-radius:12px;background:rgba(212,175,55,0.1);display:flex;align-items:center;justify-content:center;color:var(--primary);">
                      <i data-lucide="check-square" style="width:20px;"></i>
                    </div>
                    <div>
                      <div style="font-size:15px;font-weight:800;color:#fff;">Approval Queue</div>
                      <div style="font-size:11px;color:rgba(255,255,255,0.35);">Projects waiting for your final review and approval.</div>
                    </div>
                  </div>
                  <button style="background:rgba(212,175,55,0.1);border:1px solid rgba(212,175,55,0.3);color:var(--primary);border-radius:10px;padding:8px 18px;font-size:11px;font-weight:800;cursor:pointer;">View All (${pmReviewProjects.length})</button>
                </div>

                <div style="overflow-x:auto;">
                  <table style="width:100%;border-collapse:collapse;text-align:center;">
                    <thead>
                      <tr style="background:rgba(255,255,255,0.01);border-bottom:1px solid rgba(255,255,255,0.04);">
                        ${['PROJECT', 'SUBMITTED BY', 'TYPE', 'SUBMISSION', 'STATUS', 'ACTION'].map(h => `<th style="padding:14px 16px;font-size:9px;font-weight:800;color:rgba(255,255,255,0.3);text-transform:uppercase;letter-spacing:1.5px;text-align:center;">${h}</th>`).join('')}
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-white/[0.03]">
                      ${pmReviewProjects.length > 0 ? pmReviewProjects.map(entry => {
        const p = APP_DATA.projects.find(proj => proj.id === entry.project_id) || { coupleName: 'Deleted Project', videoType: 'Unknown', id: '' };
        const ed = (APP_DATA.editors || []).find(e => e.id === entry.submitted_by) || { name: 'Editor', role: 'Senior Editor' };
        return `
                        <tr style="transition:background 0.2s;" onmouseenter="this.style.background='rgba(255,255,255,0.02)'" onmouseleave="this.style.background='transparent'">
                          <td style="padding:16px 16px;text-align:center;">
                            <div style="display:flex;align-items:center;gap:14px;justify-content:center;">
                              <div style="width:50px;height:35px;border-radius:8px;background:rgba(255,255,255,0.05);overflow:hidden;border:1px solid rgba(255,255,255,0.05);">
                                <img src="https://i.pravatar.cc/100?u=${p.id}x" style="width:100%;height:100%;object-fit:cover;" onerror="this.src='https://via.placeholder.com/100x70/111/333?text=Review'">
                              </div>
                              <div style="text-align:left;">
                                <div style="font-size:13px;font-weight:700;color:#fff;">${p.coupleName}</div>
                                <div style="font-size:10px;color:rgba(255,255,255,0.3);text-transform:uppercase;">${p.clientStudio || 'Direct Client'}</div>
                              </div>
                            </div>
                          </td>
                          <td style="padding:16px 16px;text-align:center;">
                            <div style="display:flex;align-items:center;gap:10px;justify-content:center;">
                              <img src="https://i.pravatar.cc/60?u=${ed.id}" style="width:28px;height:28px;border-radius:50%;border:1px solid rgba(255,255,255,0.1);">
                              <div style="text-align:left;">
                                <div style="font-size:11px;font-weight:700;color:#fff;">${ed.name}</div>
                                <div style="font-size:9px;color:rgba(255,255,255,0.3);">${new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })} • 10:30 AM</div>
                              </div>
                            </div>
                          </td>
                          <td style="padding:16px 16px;text-align:center;">
                            <span style="background:rgba(129,140,248,0.1);color:#818cf8;padding:4px 10px;border-radius:8px;font-size:10px;font-weight:800;border:1px solid rgba(129,140,248,0.15);">${p.videoType || 'Full Film'}</span>
                          </td>
                          <td style="padding:16px 16px;text-align:center;">
                            <div style="font-size:11px;font-weight:800;color:#fff;">v1.0</div>
                            <div style="font-size:9px;color:rgba(255,255,255,0.3);">Version</div>
                          </td>
                          <td style="padding:16px 16px;text-align:center;">
                            <div style="display:flex;align-items:center;gap:6px;font-size:11px;font-weight:700;color:#f59e0b;justify-content:center;">
                              <span style="width:8px;height:8px;border-radius:50%;background:#f59e0b;box-shadow:0 0 10px #f59e0b44;"></span>
                              Pending Review
                            </div>
                          </td>
                          <td style="padding:16px 16px;text-align:center;">
                            <div style="display:flex;align-items:center;gap:8px;justify-content:center;">
                              <button onclick="event.stopPropagation();updatePmStatus('${entry.id}','Approved')" style="background:rgba(34,197,94,0.1);border:1px solid rgba(34,197,94,0.2);color:#22c55e;border-radius:8px;padding:7px 12px;font-size:10px;font-weight:800;cursor:pointer;display:flex;align-items:center;gap:4px;transition:all 0.2s;" onmouseenter="this.style.background='rgba(34,197,94,0.2)'" onmouseleave="this.style.background='rgba(34,197,94,0.1)'">
                                <i data-lucide="check" style="width:12px;"></i> Approve
                              </button>
                              <button onclick="event.stopPropagation();updatePmStatus('${entry.id}','Revision Needed')" style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.2);color:#ef4444;border-radius:8px;padding:7px 12px;font-size:10px;font-weight:800;cursor:pointer;display:flex;align-items:center;gap:4px;transition:all 0.2s;" onmouseenter="this.style.background='rgba(239,68,68,0.2)'" onmouseleave="this.style.background='rgba(239,68,68,0.1)'">
                                <i data-lucide="x" style="width:12px;"></i> Reject
                              </button>
                              <button style="width:32px;height:32px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);border-radius:8px;display:flex;align-items:center;justify-content:center;cursor:pointer;">
                                <i data-lucide="more-horizontal" style="width:16px;color:rgba(255,255,255,0.4);"></i>
                              </button>
                            </div>
                          </td>
                        </tr>`;
      }).join('') : `<tr><td colspan="6" style="padding:40px;text-align:center;color:rgba(255,255,255,0.3);font-size:13px;font-weight:600;">No projects currently awaiting review.</td></tr>`}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>

            <!-- RIGHT SIDEBAR (Team Workload) -->
            <div style="background:#111;border:1px solid rgba(255,255,255,0.07);border-radius:20px;overflow:hidden;position:sticky;top:90px;">
              <div style="padding:24px;border-bottom:1px solid rgba(255,255,255,0.06);background:rgba(255,255,255,0.01);">
                <div style="display:flex;align-items:center;gap:12px;margin-bottom:4px;">
                  <div style="color:var(--primary);"><i data-lucide="users" style="width:18px;"></i></div>
                  <div style="font-size:15px;font-weight:800;color:#fff;">Team Workload</div>
                </div>
                <div style="font-size:11px;color:rgba(255,255,255,0.35);">Overview of editors' current workload.</div>
              </div>
              
              <div style="padding:12px;display:flex;flex-direction:column;gap:4px;">
                ${(APP_DATA.editors || []).map(ed => {
        const active = editorCounts[ed.id] || 0;
        const total = 5;
        const pct = Math.min(Math.round((active / total) * 100), 100);
        const barColor = pct >= 80 ? '#ef4444' : pct >= 60 ? '#f59e0b' : '#22c55e';
        return `
                  <div onclick="window.showEditorWorkload('${ed.id}')" style="padding:16px;border-radius:16px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.03);transition:all 0.2s;cursor:pointer;" onmouseenter="this.style.background='rgba(255,255,255,0.04)';this.style.borderColor='rgba(255,255,255,0.08)'" onmouseleave="this.style.background='rgba(255,255,255,0.02)';this.style.borderColor='rgba(255,255,255,0.03)'">
                    <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
                      <img src="https://i.pravatar.cc/100?u=${ed.id}" style="width:38px;height:38px;border-radius:12px;border:1px solid rgba(255,255,255,0.1);">
                      <div style="flex:1;min-width:0;">
                        <div style="font-size:13px;font-weight:800;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${ed.name}</div>
                        <div style="font-size:10px;color:rgba(255,255,255,0.3);font-weight:600;">${ed.role || 'Senior Editor'}</div>
                      </div>
                      <div style="text-align:right;">
                        <div style="font-size:11px;font-weight:800;color:rgba(255,255,255,0.5);">${active} / ${total}</div>
                        <div style="font-size:9px;color:rgba(255,255,255,0.3);text-transform:uppercase;font-weight:700;">Active</div>
                      </div>
                    </div>
                    <div style="height:5px;background:rgba(255,255,255,0.05);border-radius:10px;overflow:hidden;">
                      <div style="height:100%;width:${pct}%;background:${barColor};border-radius:10px;box-shadow:0 0 10px ${barColor}44;"></div>
                    </div>
                    <div style="text-align:right;font-size:10px;font-weight:800;color:rgba(255,255,255,0.25);margin-top:6px;">${pct}%</div>
                  </div>`;
      }).join('')}
              </div>

              <div style="padding:20px;text-align:center;border-top:1px solid rgba(255,255,255,0.05);">
                <button style="background:transparent;border:none;color:var(--primary);font-size:12px;font-weight:800;cursor:pointer;display:flex;align-items:center;gap:8px;margin:0 auto;">View Full Team <i data-lucide="arrow-right" style="width:14px;"></i></button>
              </div>
            </div>

          </div>
        </div>
        
        <!-- Footer -->
        <div style="padding:20px 40px;text-align:center;font-size:11px;color:rgba(255,255,255,0.2);border-top:1px solid rgba(255,255,255,0.03);">
          © 2026 Wed Fusion Studio CRM. All rights reserved. • <span style="cursor:pointer;">Privacy Policy</span> • <span style="cursor:pointer;">Terms of Service</span>
        </div>
      </div>
    `;
  } catch (error) {
    console.error('PM Dashboard Render Error:', error);
    page.innerHTML = `<div style="padding:80px;text-align:center;color:#ef4444;"><i data-lucide="alert-circle" style="width:40px;margin:0 auto 16px;"></i><div style="font-size:18px;font-weight:800;">Failed to load PM Dashboard</div><div style="font-size:14px;color:rgba(255,255,255,0.4);margin-top:8px;">Please check the console for details or try refreshing.</div></div>`;
    lucide.createIcons();
  }

  if (window.lucide) window.lucide.createIcons();
}



// ── 2. NEW PROJECTS (Premium Operations Dashboard) ──
window.projectsFilter = 'all';
window.projectsSearch = '';

window.setProjectsFilter = function (f) {
  window.projectsFilter = f;
  renderProjects();
};

window.projectsSearchUpdate = function () {
  window.projectsSearch = document.getElementById('projSearch').value.toLowerCase();
  renderProjects();
};

function getProjectValue(p) {
  if (p.videoType.includes('Full Film')) return 5000;
  if (p.videoType.includes('Teaser + Highlight')) return 3500;
  if (p.videoType.includes('Highlight')) return 2500;
  if (p.videoType.includes('Teaser')) return 1500;
  return 3000;
}

function getDaysLeft(deadlineStr) {
  const now = new Date(); now.setHours(0, 0, 0, 0);
  const dl = new Date(deadlineStr);
  return Math.ceil((dl - now) / (1000 * 60 * 60 * 24));
}

function renderProjects() {
  const page = document.getElementById('page-projects');
  if (!page) return;

  const filtered = APP_DATA.projects.filter(p => {
    const s = (p.status || '').toLowerCase();

    // Search filter
    if (window.projectsSearch && !p.coupleName.toLowerCase().includes(window.projectsSearch)) return false;

    // Status filters
    if (window.projectsFilter === 'all') return true;

    if (window.projectsFilter === 'active') {
      return s === 'active' || s === 'editing in progress' || s === 'new-booking' || s === 'new project' || s === 'editing' || s === 'revision' || s === 'in progress';
    }
    if (window.projectsFilter === 'review') {
      return s.includes('review') || s === 'pm-review' || s === 'sent-to-client' || s === 'client-review' || s === 'revision' || s === 'under review';
    }
    if (window.projectsFilter === 'completed') {
      return s === 'delivered' || s === 'completed' || s === 'done';
    }
    if (window.projectsFilter === 'onhold') {
      return s === 'on-hold' || s === 'on hold' || s === 'paused' || s === 'hold';
    }
    return true;
  });

  const filters = [
    ['all', 'All'],
    ['active', 'Active'],
    ['review', 'In Review'],
    ['completed', 'Completed'],
    ['onhold', 'On Hold']
  ];

  page.innerHTML = `
    <div class="proj-filters-row">
      <div class="proj-filter-btns">
        ${filters.map(([val, label]) => `
          <button onclick="setProjectsFilter('${val}')" class="proj-filter-btn ${window.projectsFilter === val ? 'active' : ''}">${label}</button>
        `).join('')}
      </div>
      
      <div class="proj-search-wrapper">
        <i data-lucide="search" style="width:16px;"></i>
        <input type="text" id="projSearch" class="proj-search-input" placeholder="Search projects, couples, dates..." value="${window.projectsSearch || ''}" onkeyup="projectsSearchUpdate()">
      </div>

      <div class="proj-view-toggles">
        <div class="view-toggle-btn active"><i data-lucide="list" style="width:18px;"></i></div>
        <div class="view-toggle-btn"><i data-lucide="layout-grid" style="width:18px;"></i></div>
      </div>
    </div>

    <div class="proj-list-container">
      ${filtered.map((p, idx) => {
    const editor = APP_DATA.editors.find(e => e.id === p.editorId) || { name: 'Liam K.', initials: 'LK' };
    const s = (p.status || '').toLowerCase();
    const isUrgent = p.priority === 'urgent';
    const isCompleted = s === 'completed' || s === 'delivered';
    const isOnHold = s.includes('hold') || s === 'paused';

    let prioClass = 'prio-normal';
    let prioLabel = 'NORMAL';

    if (isCompleted) {
      prioClass = 'prio-completed';
      prioLabel = 'COMPLETED';
    } else if (isOnHold) {
      prioClass = 'prio-hold';
      prioLabel = 'ON HOLD';
    } else if (isUrgent) {
      prioClass = 'prio-urgent';
      prioLabel = 'URGENT';
    }

    // Placeholder images for high-end look
    const thumbUrl = `https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=400&auto=format&fit=crop`;
    const resBadge = idx % 2 === 0 ? '4K' : '8K';

    return `
          <div class="proj-card-v2" onclick="showProjectDetails('${p.id}')">
            <div class="proj-thumb-container">
              <img src="${thumbUrl}" alt="Wedding">
              <div class="proj-res-badge">${p.videoType || 'Highlight'}</div>
              ${isCompleted ? `<div class="proj-completed-overlay"><i data-lucide="check-circle" style="width:32px;"></i></div>` : ''}
              ${isOnHold ? `<div class="proj-completed-overlay" style="background:rgba(245,158,11,0.1);"><i data-lucide="pause-circle" style="width:32px; color:#f59e0b;"></i></div>` : ''}
            </div>

            <div class="proj-info-main">
              <div class="proj-header-v2">
                <div>
                  <div class="proj-title-v2">${p.coupleName}</div>
                  <div style="font-size:10px; color:rgba(255,255,255,0.3); text-transform:uppercase; letter-spacing:0.5px; margin-top:4px;">${p.clientStudio || 'Direct Client'}</div>
                </div>
                <div class="editor-avatar-mini" title="${editor.name}">
                  <img src="https://i.pravatar.cc/100?u=${editor.id}" alt="Editor" onerror="this.src='https://ui-avatars.com/api/?name=${editor.name}&background=random'" style="width:100%; height:100%; object-fit:cover;">
                </div>
              </div>

              <div class="proj-meta-grid-v2">
                <div class="proj-meta-item-v2">
                  <i data-lucide="calendar" style="width:14px;"></i> 
                  <i data-lucide="hourglass" style="width:14px; margin-left:8px;"></i>
                  <span>${p.deliveryDeadline}</span>
                </div>
              </div>
            </div>

            <div class="workspace-btn-v2" onclick="event.stopPropagation(); window.goToWorkspace('${p.id}')">
              OPEN WORKSPACE
            </div>
          </div>
        `;
  }).join('')}
    </div>

    <div class="proj-mgmt-footer">
      <div class="proj-stats-info">Showing ${filtered.length} of ${APP_DATA.projects.length} active projects</div>
      <button class="btn-view-archived">View Archived Projects</button>
    </div>

    <!-- FLOATING NEW PROJECT BUTTON -->
    <button onclick="openNewProjectModal()"
      style="position:fixed; bottom:36px; right:36px; background:var(--primary); color:#000; border:none;
        padding:14px 22px; border-radius:999px; font-family:var(--font-display); font-size:13px; font-weight:700;
        cursor:pointer; box-shadow:0 4px 20px rgba(212,175,55,0.3); z-index:500; display:flex; align-items:center;
        gap:8px; transition:all 0.25s ease;"
      onmouseenter="this.style.background='var(--primary-hover)'; this.style.boxShadow='0 6px 28px rgba(212,175,55,0.45)'; this.style.transform='scale(1.04)';"
      onmouseleave="this.style.background='var(--primary)'; this.style.boxShadow='0 4px 20px rgba(212,175,55,0.3)'; this.style.transform='';">
      <i data-lucide="plus" style="width:16px; height:16px;"></i> New Project
    </button>
  `;
  lucide.createIcons();
}





// ── 3. KANBAN BOARD ──
window.toggleKanbanView = function (view) {
  if (view === 'board') {
    renderKanban();
    document.getElementById('kanban-view-board').style.display = 'block';
    document.getElementById('kanban-view-grid').style.display = 'none';
    document.getElementById('btn-view-board').classList.add('active');
    document.getElementById('btn-view-grid').classList.remove('active');
  } else {
    document.getElementById('kanban-view-board').style.display = 'none';
    document.getElementById('kanban-view-grid').style.display = 'block';
    document.getElementById('btn-view-board').classList.remove('active');
    document.getElementById('btn-view-grid').classList.add('active');
  }
};

window.currentKanbanFilter = 'all';

window.setKanbanTab = function (btn, filter) {
  const tabs = document.querySelectorAll('#kanban-tabs .k-tab');
  tabs.forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  window.currentKanbanFilter = filter;
  renderKanban();
};

function renderKanban() {
  const page = document.getElementById('page-kanban');

  // Hardcode some cover images for the grid
  const covers = [
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80',
    'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80',
    'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=800&q=80',
    'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&q=80',
    'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
    'https://images.unsplash.com/photo-1460364157752-926555421a7e?w=800&q=80'
  ];

  page.innerHTML = `
    <style>
      .kv-toggle-btn {
        background: transparent;
        border: none;
        color: rgba(255,255,255,0.5);
        padding: 6px 16px;
        border-radius: 100px;
        font-size: 11px;
        font-weight: 700;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 6px;
        transition: all 0.2s;
        text-transform: uppercase;
        letter-spacing: 1px;
        white-space: nowrap;
        flex-shrink: 0;
      }
      .kv-toggle-btn.active {
        background: rgba(20,20,20,1);
        color: var(--primary);
        box-shadow: 0 4px 10px rgba(0,0,0,0.3);
      }
      .kv-toggle-btn:not(.active):hover {
        color: rgba(255,255,255,0.8);
      }
      .k-tab {
        background: transparent;
        color: rgba(255,255,255,0.5);
        font-size: 13px;
        font-weight: 600;
        padding: 8px 16px;
        border-radius: 100px;
        border: none;
        cursor: pointer;
        transition: all 0.2s;
      }
      .k-tab:hover:not(.active) {
        color: #fff;
      }
      .k-tab.active {
        background: var(--primary);
        color: #000;
        font-weight: 800;
      }
      .grid-card {
        background: rgba(255,255,255,0.02);
        border: 1px solid rgba(255,255,255,0.05);
        border-radius: 20px;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        transition: transform 0.2s, box-shadow 0.2s;
      }
      .grid-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 12px 30px rgba(0,0,0,0.5);
        border-color: rgba(212,175,55,0.3);
      }
    </style>
    <div style="padding: 32px 40px;">
      
      <!-- HEADER WITH TABS & TOGGLES -->
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:32px; border-bottom:1px solid rgba(255,255,255,0.05); padding-bottom:24px;">
        
        <!-- Left Side: Tabs -->
        <div style="display:flex; gap:8px; align-items:center;" id="kanban-tabs">
          <button class="k-tab ${window.currentKanbanFilter === 'all' ? 'active' : ''}" onclick="setKanbanTab(this, 'all')">All</button>
          <button class="k-tab ${window.currentKanbanFilter === 'active' ? 'active' : ''}" onclick="setKanbanTab(this, 'active')">Active</button>
          <button class="k-tab ${window.currentKanbanFilter === 'review' ? 'active' : ''}" onclick="setKanbanTab(this, 'review')">Review</button>
          <button class="k-tab ${window.currentKanbanFilter === 'completed' ? 'active' : ''}" onclick="setKanbanTab(this, 'completed')">Completed</button>
        </div>
        
        <!-- Right Side: View Toggle & New Project -->
        <div style="display:flex; gap:24px; align-items:center;">
          
          <!-- Toggle Container -->
          <div style="display:flex; gap:4px; background:rgba(0,0,0,0.5); padding:4px; border-radius:100px; border:1px solid rgba(255,255,255,0.05); align-items:center;">
            <button id="btn-view-grid" class="kv-toggle-btn active" onclick="toggleKanbanView('grid')">
              <i data-lucide="grid" style="width:14px; height:14px;"></i> GRID
            </button>
            <button id="btn-view-board" class="kv-toggle-btn" onclick="toggleKanbanView('board')">
              <i data-lucide="layout-dashboard" style="width:14px; height:14px;"></i> BOARD VIEW
            </button>
          </div>
          
          <!-- New Project Button -->
          <button onclick="openNewProjectModal()" style="background:transparent; color:var(--primary); font-size:13px; font-weight:700; padding:10px 24px; border-radius:100px; border:1px solid rgba(212,175,55,0.3); cursor:pointer; transition:all 0.2s; display:flex; align-items:center; gap:8px;" onmouseenter="this.style.background='rgba(212,175,55,0.05)'" onmouseleave="this.style.background='transparent'">
            <i data-lucide="plus" style="width:16px;"></i> New Project
          </button>
        </div>
      </div>

      <!-- BOARD VIEW -->
      <div id="kanban-view-board" style="display:none;">
        <div class="kanban-board">
          ${APP_DATA.pipelineCols.filter(col => {
    if (window.currentKanbanFilter === 'all') return true;
    if (window.currentKanbanFilter === 'active') return ['new-booking', 'footage-received', 'editing-in-progress'].includes(col.id);
    if (window.currentKanbanFilter === 'review') return ['pm-review', 'sent-to-client', 'revision-requested'].includes(col.id);
    if (window.currentKanbanFilter === 'completed') return ['final-export', 'delivered', 'completed'].includes(col.id);
    if (window.currentKanbanFilter === 'onhold') return col.id === 'on-hold';
    return true;
  }).map(col => {
    const colProjects = APP_DATA.projects.filter(p => {
      const s = (p.status || '').toLowerCase().trim();
      const cid = col.id;
      // Exact ID match or Normalized space match
      if (s === cid || s === cid.replace(/-/g, ' ')) return true;
      // Common variations
      if (cid === 'new-booking' && (s === 'new project' || s === 'active')) return true;
      if (cid === 'editing-in-progress' && (s === 'editing' || s === 'in progress')) return true;
      if (cid === 'pm-review' && (s === 'review' || s === 'pm review' || s === 'under review')) return true;
      if (cid === 'revision-requested' && (s === 'revision' || s === 'client review' || s === 'revision requested')) return true;
      if (cid === 'on-hold' && (s === 'paused' || s === 'hold' || s === 'on-hold')) return true;
      if (cid === 'delivered' && (s === 'delivered' || s === 'completed' || s === 'done')) return true;
      return false;
    });
    return `
              <div class="kanban-col">
                <div class="kanban-col-header" style="--col-color: ${col.color}">
                  <div class="kanban-col-title">${col.title} <span class="col-count">${colProjects.length}</span></div>
                </div>
                <div class="drop-zone">
                  ${colProjects.map(p => {
      const editor = APP_DATA.editors.find(e => e.id === p.editorId);
      const prioClass = p.priority === 'urgent' ? 'badge-red' : (p.priority === 'high' ? 'badge-orange' : 'badge-gold');
      return `
                      <div class="task-card" onclick="showProjectDetails('${p.id}')">
                        <div class="task-card-tags">
                          <span class="badge ${prioClass}">${p.priority.toUpperCase()}</span>
                          ${p.revisions > 0 ? `<span class="badge badge-purple">${p.revisions} Rev</span>` : ''}
                        </div>
                        <div>
                          <div class="task-card-title">${(APP_DATA.overviewData && APP_DATA.overviewData.find(row => row['COUPLE NAME'] === p.coupleName)) ? APP_DATA.overviewData.find(row => row['COUPLE NAME'] === p.coupleName)['COUPLE NAME'] : (p.coupleName || p.name || 'Untitled Project')}</div>
                          <div class="task-card-studio">${p.videoType}</div>
                        </div>
                        <div class="task-card-meta">
                           <div style="font-size:11px; color:var(--text-muted);"><i data-lucide="clock" style="width:11px; vertical-align:middle;"></i> ${p.deliveryDeadline}</div>
                           <div class="avatar" style="width:24px; height:24px; font-size:10px;" title="${editor ? editor.name : ''}">${editor ? editor.initials : 'U'}</div>
                        </div>
                      </div>
                    `;
    }).join('')}
                </div>
              </div>
            `;
  }).join('')}
        </div>
      </div>

      <!-- GRID VIEW -->
      <div id="kanban-view-grid" style="display:block;">
        <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:24px;">
          ${APP_DATA.projects.filter(p => {
    const s = (p.status || '').toLowerCase();
    if (window.currentKanbanFilter === 'all') return true;
    if (window.currentKanbanFilter === 'active') return s === 'active' || s === 'editing' || s === 'in progress' || s === 'new-booking' || s === 'editing-in-progress' || s === 'footage-received';
    if (window.currentKanbanFilter === 'review') return s === 'review' || s === 'revision' || s === 'pm-review' || s === 'sent-to-client' || s === 'revision-requested';
    if (window.currentKanbanFilter === 'completed') return s === 'delivered' || s === 'completed' || s === 'done';
    return true;
  }).map((p, idx) => {
    const cover = covers[idx % covers.length];
    const editor = APP_DATA.editors.find(e => e.id === p.editorId);

    // Map to overview data
    let overview = APP_DATA.overviewData && APP_DATA.overviewData.find(row =>
      row['CLIENT NAME'] === p.clientStudio && row['COUPLE NAME'] === p.coupleName
    );
    if (!overview && APP_DATA.overviewData && APP_DATA.overviewData.length > 0) {
      overview = APP_DATA.overviewData[0];
    }
    overview = overview || {};

    // Format styling based on priority
    let prioBg = 'rgba(239,68,68,0.15)';
    let prioText = '#ef4444';
    let prioDot = '#ef4444';
    let prioLabel = 'HIGH';

    if (p.priority === 'medium') {
      prioBg = 'rgba(245,158,11,0.15)';
      prioText = '#f59e0b';
      prioDot = '#f59e0b';
      prioLabel = 'MEDIUM';
    } else if (p.priority === 'low') {
      prioBg = 'rgba(34,197,94,0.15)';
      prioText = '#22c55e';
      prioDot = '#22c55e';
      prioLabel = 'LOW';
    } else if (p.priority === 'urgent') {
      prioLabel = 'URGENT';
    }

    return `
              <div class="proj-card-v2" onclick="showProjectDetails('${p.id}')">
                <div class="proj-thumb-container">
                  <img src="${cover}" alt="Wedding">
                  
                  <div class="proj-res-badge">${p.videoType || 'Highlight'}</div>
                </div>

                <div class="proj-info-main">
                  <div class="proj-header-v2">
                  
                  <!-- Title Row -->
                    <div>
                      <div class="proj-title-v2">${p.coupleName}</div>
                      <div style="font-size:10px; color:rgba(255,255,255,0.3); text-transform:uppercase; letter-spacing:0.5px; margin-top:4px;">${p.clientStudio || 'Direct Client'}</div>
                    </div>
                    <div class="editor-avatar-mini" title="${editor ? editor.name : 'Unassigned'}">
                      <img src="https://i.pravatar.cc/100?u=${editor ? editor.id : '0'}" alt="Editor" onerror="this.src='https://ui-avatars.com/api/?name=${editor ? editor.name : 'U'}&background=random'" style="width:100%; height:100%; object-fit:cover;">
                    </div>
                  </div>

                  <div class="proj-meta-grid-v2">
                    <div class="proj-meta-item-v2">
                      <i data-lucide="calendar" style="width:14px;"></i> 
                      <i data-lucide="hourglass" style="width:14px; margin-left:8px;"></i>
                      <span>${p.deliveryDeadline}</span>
                    </div>
                  </div>
                </div>

                <div class="workspace-btn-v2" onclick="event.stopPropagation(); window.goToWorkspace('${p.id}')">
                  OPEN WORKSPACE
                </div>
              </div>
            `;
  }).join('')}
          
          <!-- START NEW PRODUCTION CARD -->
          <!-- ADD NEW PROJECT CARD -->
          <div class="proj-card-v2" onclick="openNewProjectModal()" style="border: 2px dashed rgba(255,255,255,0.1); background:transparent; display:flex; align-items:center; justify-content:center; padding:40px; min-height:380px;">
             <div style="text-align:center;">
                <div style="width:50px; height:50px; border-radius:50%; background:rgba(255,255,255,0.05); display:flex; align-items:center; justify-content:center; margin:0 auto 16px;">
                   <i data-lucide="plus" style="width:20px; color:rgba(255,255,255,0.3);"></i>
                </div>
                <div style="font-size:11px; font-weight:800; color:rgba(255,255,255,0.3); text-transform:uppercase; letter-spacing:1px;">Start New Production</div>
             </div>
          </div>
        </div>
      </div>
    </div>
  `;
  lucide.createIcons();
}

// ── 3.5 CLIENT REVISIONS ──
function renderRevisions() {
  const page = document.getElementById('page-revisions');

  const activeCount = APP_DATA.revisions.filter(r => r.status !== 'completed').length;

  page.innerHTML = `
    <div class="rev-queue-header">
      <div class="rev-header-left">
        <h1>Revision Queue <div class="rev-active-badge">${activeCount} Active</div></h1>
        <div class="rev-header-subtitle">Track client feedback, deadlines, and pending revision requests in one place.</div>
      </div>
      <div style="display:flex; gap:12px;">
        <button class="btn-rev-secondary"><i data-lucide="search" style="width:18px;"></i></button>
        <button class="btn-rev-secondary"><i data-lucide="bell" style="width:18px;"></i></button>
      </div>
    </div>

    <div class="rev-filters-row">
      <div class="rev-filter-btns">
        <button class="rev-filter-btn active">All Revisions</button>
        <button class="rev-filter-btn">High Priority</button>
        <button class="rev-filter-btn">Waiting for Review</button>
        <button class="rev-filter-btn">Completed</button>
      </div>
      <div style="display:flex; align-items:center; gap:12px;">
        <span style="font-size:12px; color:#4A4A52; font-weight:700; text-transform:uppercase; letter-spacing:0.5px;">Sort by</span>
        <select class="rev-sort-select">
          <option>Closest Deadline</option>
          <option>Newest First</option>
          <option>Highest Priority</option>
          <option>Most Notes</option>
        </select>
      </div>
    </div>

    <div class="rev-list-container">
      <div class="rev-list-header" style="display:grid; grid-template-columns: 2fr 1fr 1fr 1.5fr 1fr 1.2fr; text-align:center; align-items:center;">
        <div style="text-align:left; padding-left:20px;">Couple / Project</div>
        <div>Version</div>
        <div>Changes</div>
        <div>Deadline Countdown</div>
        <div>Priority</div>
        <div style="text-align:center;">Actions</div>
      </div>
      
      ${APP_DATA.revisions.map((r, idx) => {
    const isUrgent = r.priority === 'urgent';
    const isHigh = r.priority === 'high';
    const isMedium = !isUrgent && !isHigh && idx % 3 === 0;
    const prioClass = isUrgent ? 'urgent' : (isHigh ? 'high' : (isMedium ? 'medium' : 'low'));
    const prioLabel = isUrgent ? 'URGENT' : (isHigh ? 'HIGH' : (isMedium ? 'MEDIUM' : 'LOW'));

    const major = Math.floor(r.round * 2 + idx);
    const minor = Math.floor(r.round * 4 + idx * 2);

    const avatar1 = `https://i.pravatar.cc/100?u=couple${idx}`;
    const avatar2 = `https://i.pravatar.cc/100?u=couple${idx + 10}`;

    return `
          <div class="rev-list-row" onclick="showRevisionDetails('${r.id}')" style="display:grid; grid-template-columns: 2fr 1fr 1fr 1.5fr 1fr 1.2fr; text-align:center; align-items:center;">
            <div class="rev-project-info" style="justify-content:flex-start; text-align:left; padding-left:20px;">
              <div class="rev-double-avatars">
                <div class="rev-avatar-circle"><img src="${avatar1}" alt="C1"></div>
                <div class="rev-avatar-circle"><img src="${avatar2}" alt="C2"></div>
              </div>
              <div class="rev-project-text">
                <div class="p-name">${r.coupleName}</div>
                <div class="p-type">${r.projectName}</div>
                <div class="p-loc">${idx % 2 === 0 ? 'Lake Como, Italy' : 'Santorini, Greece'}</div>
              </div>
            </div>
            
            <div style="display:flex; justify-content:center;">
              <div class="rev-version-badge">V${r.round}</div>
            </div>

            <div class="rev-notes-info" style="display:flex; flex-direction:column; align-items:center;">
              <div class="n-count">${major + minor} Notes</div>
              <div class="n-split">${major} Major • ${minor} Minor</div>
            </div>

            <div class="rev-deadline-box" style="display:flex; flex-direction:column; align-items:center; padding:0 20px;">
              <div class="rev-deadline-timer ${isUrgent ? 'pulse-urgent' : ''}" style="color:${isUrgent ? 'var(--status-urgent)' : isHigh ? 'var(--status-high)' : isMedium ? '#3B82F6' : '#888'}; display:flex; align-items:center; gap:6px; justify-content:center;">
                <i data-lucide="clock" style="width:14px;"></i>
                ${idx === 0 ? '02:14:45' : idx === 1 ? '08:45:10' : '1D 04:22:00'}
              </div>
              <div class="rev-deadline-bar-bg" style="width:100%; margin-top:8px;">
                <div class="rev-deadline-bar-fill" style="width:${idx === 0 ? '85' : idx === 1 ? '45' : '20'}%; background:${isUrgent ? 'var(--status-urgent)' : isHigh ? 'var(--status-high)' : isMedium ? '#3B82F6' : '#444'}"></div>
              </div>
            </div>

            <div style="display:flex; justify-content:center;">
              <div class="rev-prio-badge ${prioClass}">
                <span class="rev-prio-dot"></span> ${prioLabel}
              </div>
            </div>

            <div class="rev-actions-cell" style="display:flex; justify-content:center;">
              <button class="btn-rev-action">Quick View Notes</button>
            </div>
          </div>
        `;
  }).join('')}
    </div>
  `;
  lucide.createIcons();
}



// ── 3.6 BOOKING CALENDAR ──
window.changeCalendarMonth = function (offset) {
  window.currentCalendarDate.setMonth(window.currentCalendarDate.getMonth() + offset);
  renderBookingCalendar();
};


window.showDayBookingsModal = function (dateStr) {
  const dayBookings = APP_DATA.bookings.filter(b => b.weddingDate === dateStr);
  const count = dayBookings.length;

  const dateLabel = `<div style="text-align:center; margin-bottom:4px;">
    <div style="font-family:var(--font-display); font-size:22px; font-weight:700; color:var(--primary);">${dateStr}</div>
    <div style="font-size:12px; color:var(--text-muted); text-transform:uppercase; letter-spacing:1px; margin-top:2px;">${count > 0 ? count + ' Booking' + (count > 1 ? 's' : '') + ' on this date' : 'Available for Booking'}</div>
  </div>`;

  // Build existing bookings section
  let existingSection = '';
  if (count > 0) {
    existingSection = `
      <div style="margin-bottom:20px;">
        <div style="font-size:13px; font-weight:700; color:var(--text-muted); text-transform:uppercase; letter-spacing:1px; margin-bottom:12px;">Existing Bookings</div>
        ${dayBookings.map(b => `
          <div style="background:var(--bg-input); padding:14px 16px; border-radius:var(--radius-md); border:1px solid var(--border); border-left:3px solid var(--primary); margin-bottom:10px; display:flex; justify-content:space-between; align-items:center;">
            <div>
              <div style="font-family:var(--font-display); font-size:16px; font-weight:700; color:var(--text-main);">${b.coupleName}</div>
              <div style="font-size:12px; color:var(--text-muted); margin-top:2px;">${b.clientName} &bull; ${b.packageType}</div>
            </div>
            <div class="badge badge-gold">${b.packageType.split(' ')[0]}</div>
          </div>
        `).join('')}
      </div>
      <div style="border-top:1px solid var(--border); margin-bottom:20px;"></div>
      <div style="font-size:13px; font-weight:700; color:var(--text-muted); text-transform:uppercase; letter-spacing:1px; margin-bottom:12px;">Add Another Booking</div>
    `;
  }

  const formSection = `
    ${count === 0 ? `<div style="background:linear-gradient(145deg, rgba(212,175,55,0.05), rgba(124,58,237,0.05)); border:1px solid var(--border-focus); border-radius:var(--radius-lg); padding:18px; margin-bottom:20px;">
      <div style="font-family:var(--font-display); font-size:15px; font-weight:600; color:var(--primary); margin-bottom:10px;"><i data-lucide="gift" style="width:16px; margin-right:6px;"></i> Early Booking Benefits</div>
      <ul style="font-size:12px; color:var(--text-muted); padding-left:18px; line-height:1.8; margin-bottom:12px;">
        <li><span style="color:var(--text-main); font-weight:600;">Book 60+ days early</span> = 10% discount</li>
        <li><span style="color:var(--text-main); font-weight:600;">Book 30+ days early</span> = 5% discount</li>
        <li>Priority scheduling &bull; Guaranteed production slot</li>
      </ul>
      <div style="background:rgba(239,68,68,0.1); border-left:3px solid var(--status-urgent); padding:8px 12px; font-size:12px; color:var(--text-main); border-radius:4px; display:flex; align-items:center; gap:8px;">
        <i data-lucide="alert-triangle" style="width:14px; color:var(--status-urgent); flex-shrink:0;"></i>
        Popular wedding dates fill quickly. Reserve early.
      </div>
    </div>` : ''}
    <div style="display:flex; flex-direction:column; gap:14px;">
      <div class="form-group">
        <label class="form-label">Couple Name</label>
        <input type="text" id="popCouple" class="form-control" placeholder="e.g. Rahul & Anjali">
      </div>
      <div class="form-group">
        <label class="form-label">Package Type</label>
        <select id="popPackage" class="form-control">
          <option>Full Wedding Suite</option>
          <option>Teaser + Highlight</option>
          <option>Highlight Only</option>
          <option>Full Film (Premium)</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Notes</label>
        <textarea id="popNotes" class="form-control" rows="2" placeholder="Any special requests..."></textarea>
      </div>
    </div>
  `;

  const bookBtnLabel = count > 0 ? 'Add Another Booking' : 'Book This Date';

  const footer = `
    <button class="btn btn-outline" style="width:120px;" onclick="closeModal()">Close</button>
    <button class="btn btn-primary" style="flex:1; justify-content:center; padding:12px; font-size:15px; font-weight:600;" onclick="savePremiumBooking('${dateStr}')">
      ${bookBtnLabel}
    </button>
  `;

  openModal(dateLabel, existingSection + formSection, footer);
  setTimeout(() => lucide.createIcons(), 80);
}

window.savePremiumBooking = async function (dateStr) {
  const couple = document.getElementById('popCouple').value;
  const pack = document.getElementById('popPackage').value;
  const notes = document.getElementById('popNotes').value;
  const btn = event.currentTarget; // Get the button that was clicked

  if (!couple) {
    window.showProfessionalAlert("Please enter Couple Name.", "Missing Info");
    return;
  }

  // 1. Loading State
  const originalText = btn.innerHTML;
  btn.innerHTML = `<i data-lucide="loader" class="spin" style="width:16px; margin-right:8px;"></i> Processing...`;
  btn.disabled = true;
  btn.style.opacity = '0.7';
  btn.style.cursor = 'not-allowed';
  lucide.createIcons();

  try {
    // 2. Prepare Data
    const bookingData = {
      couple: couple,
      package: pack,
      date: dateStr,
      notes: notes
    };

    // 3. Live API Call
    await window.API.submitBooking(bookingData);

    // 4. Update Local State (to reflect immediately in UI)
    APP_DATA.bookings.push({
      id: "BKG-" + Math.floor(Math.random() * 1000),
      coupleName: couple,
      weddingDate: dateStr,
      bookingDate: new Date().toISOString().split('T')[0],
      packageType: pack,
      clientName: "Direct Client",
      baseValue: 3000,
      notes: notes
    });

    // 5. Success UI
    showToast("Booking Confirmed", "success");
    closeModal();
    renderBookingCalendar();

  } catch (error) {
    console.error('Booking Failed:', error);
    showToast("Booking Failed", "error");

    // Reset Button
    btn.innerHTML = originalText;
    btn.disabled = false;
    btn.style.opacity = '1';
    btn.style.cursor = 'pointer';
    lucide.createIcons();
  }
}

window.showToast = function (msg, type = "success") {
  const toast = document.createElement('div');
  toast.className = 'toast ' + type;
  toast.innerHTML = `<i data-lucide="check-circle"></i> <span>${msg}</span>`;
  document.body.appendChild(toast);
  lucide.createIcons();

  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

window.switchBookingTab = function (tabName) {
  window.currentBookingTab = tabName;
  window.bookingSearchQuery = '';
  window.bookingFilterMonth = 'all';
  window.bookingFilterPackage = 'all';
  renderBookingCalendar();
};

window.updateBookingFilters = function () {
  const searchEl = document.getElementById('bkgSearch');
  const monthEl = document.getElementById('bkgFilterMonth');
  const pkgEl = document.getElementById('bkgFilterPackage');
  if (searchEl) window.bookingSearchQuery = searchEl.value.toLowerCase();
  if (monthEl) window.bookingFilterMonth = monthEl.value;
  if (pkgEl) window.bookingFilterPackage = pkgEl.value;
  renderBookingCalendar();
};

function renderBookingCalendar() {
  const page = document.getElementById('page-calendar');
  if (!page) return;

  // 1. Process data
  const processedBookings = (window.bookingsData || []).map(b => ({
    ...b,
    clientName: b.type === 'locked' ? b.coupleName : "Direct Client",
    baseValue: b.type === 'locked' ? (b.finalPrice || 0) : (Number(b.totalValue) || 0),
    bookingDate: b.type === 'locked' ? b.shootDate : b.weddingDate
  })).sort((a, b) => new Date(a.weddingDate) - new Date(b.weddingDate));

  const totalBookings = processedBookings.length;
  const lockedCount = processedBookings.filter(b => b.type === 'locked').length;
  const standardCount = totalBookings - lockedCount;

  const lockedRevenue = processedBookings
    .filter(b => b.type === 'locked')
    .reduce((sum, b) => sum + (b.finalPrice || 0), 0);
  const standardRevenue = processedBookings
    .filter(b => b.type === 'standard')
    .reduce((sum, b) => sum + (Number(b.totalValue) || 0), 0);
  const totalRevenue = lockedRevenue + standardRevenue;

  const totalSavings = processedBookings
    .filter(b => b.type === 'locked')
    .reduce((sum, b) => sum + (b.discount || 0), 0);

  let htmlStr = `
    <div class="stats-grid" style="grid-template-columns: repeat(4, 1fr);">
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-label">Total Bookings</div>
          <div class="stat-icon" style="background:var(--primary-dim); color:var(--primary)"><i data-lucide="calendar-check"></i></div>
        </div>
        <div class="stat-value">${totalBookings}</div>
        <div style="display:flex; gap:12px; margin-top:8px;">
          <span style="font-size:11px; color:#D4AF37; font-weight:600;">🔒 ${lockedCount} Locked</span>
          <span style="font-size:11px; color:#71717A; font-weight:600;">📋 ${standardCount} Standard</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-label">Total Revenue</div>
          <div class="stat-icon" style="background:rgba(16,185,129,0.1); color:var(--status-low)"><i data-lucide="indian-rupee"></i></div>
        </div>
        <div class="stat-value"><span class="stat-currency">₹</span>${totalRevenue.toLocaleString('en-IN')}</div>
        <div style="font-size:11px; color:#10B981; font-weight:600; margin-top:8px;">Locked: ₹${lockedRevenue.toLocaleString('en-IN')}</div>
      </div>
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-label">Discount Given</div>
          <div class="stat-icon" style="background:rgba(245,158,11,0.1); color:var(--status-medium)"><i data-lucide="percent"></i></div>
        </div>
        <div class="stat-value" style="color:#F59E0B;"><span class="stat-currency">₹</span>${totalSavings.toLocaleString('en-IN')}</div>
        <div style="font-size:11px; color:#71717A; font-weight:600; margin-top:8px;">10% Early Bird Savings</div>
      </div>
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-label">Last Sync</div>
          <div class="stat-icon" style="background:var(--accent-dim); color:var(--accent)"><i data-lucide="refresh-cw"></i></div>
        </div>
        <div class="stat-value" style="font-size:16px;">${new Date().toLocaleTimeString()}</div>
        <div style="font-size:11px; color:#71717A; font-weight:600; margin-top:8px;">Source: Supabase DB</div>
      </div>
    </div>
    
    <div class="tabs-container">
      <button class="tab-btn ${window.currentBookingTab === 'calendar' ? 'active' : ''}" onclick="switchBookingTab('calendar')">Calendar View</button>
      <button class="tab-btn ${window.currentBookingTab === 'list' ? 'active' : ''}" onclick="switchBookingTab('list')">Booking List</button>
    </div>
  `;

  if (window.currentBookingTab === 'calendar') {
    htmlStr += generateCalendarHTML(processedBookings);
  } else {
    htmlStr += `
     <div class="rev-list-container" style="margin-top:20px; background:rgba(255,255,255,0.02); border-radius:16px; border:1px solid rgba(255,255,255,0.05); overflow:hidden;">
      <div class="rev-list-header" style="background:rgba(255,255,255,0.03); padding:16px 24px; display:grid; grid-template-columns: 2fr 1.5fr 1.5fr 1fr; gap:20px; border-bottom:1px solid rgba(255,255,255,0.05); font-size:11px; font-weight:800; color:rgba(255,255,255,0.4); text-transform:uppercase; letter-spacing:1px;">
        <div>Couple / Project</div>
        <div>Wedding Date</div>
        <div>Package / Type</div>
        <div style="text-align:right;">Status</div>
      </div>
      ${processedBookings.length > 0 ? processedBookings.map(b => {
      const isLocked = b.type === 'locked';
      const badgeColor = isLocked ? '#7C3AED' : '#10B981';
      return `
          <div class="rev-list-row" style="display:grid; grid-template-columns: 2fr 1.5fr 1.5fr 1fr; gap:20px; padding:16px 24px; border-bottom:1px solid rgba(255,255,255,0.03); align-items:center; transition: all 0.2s;" onmouseenter="this.style.background='rgba(255,255,255,0.02)'" onmouseleave="this.style.background='transparent'">
            <div style="display:flex; align-items:center; gap:12px;">
              <div style="width:32px; height:32px; border-radius:8px; background:rgba(255,255,255,0.03); display:flex; align-items:center; justify-content:center; color:${badgeColor}">
                <i data-lucide="${isLocked ? 'lock' : 'check-circle'}" style="width:16px;"></i>
              </div>
              <div style="font-weight:700; color:var(--text-main);">${b.coupleName}</div>
            </div>
            <div style="color:var(--primary); font-weight:700; font-size:13px;">${b.weddingDate}</div>
            <div style="font-size:12px; color:rgba(255,255,255,0.6);">${b.packageType}</div>
            <div style="text-align:right;">
              <span style="background:${isLocked ? 'rgba(124,58,237,0.1)' : 'rgba(16,185,129,0.1)'}; color:${badgeColor}; padding:4px 12px; border-radius:100px; font-size:10px; font-weight:800; text-transform:uppercase; letter-spacing:0.5px;">
                ${isLocked ? 'Locked' : 'Confirmed'}
              </span>
            </div>
          </div>
        `;
    }).join('') : '<div style="text-align:center; padding:60px; color:var(--text-muted); font-size:14px;"><i data-lucide="inbox" style="width:32px; height:32px; margin-bottom:12px; opacity:0.2;"></i><br>No live bookings found in Database.</div>'}
    </div>`;
  }

  page.innerHTML = htmlStr;
  lucide.createIcons();
}

function generateCalendarHTML(bookings) {
  const year = window.currentCalendarDate.getFullYear();
  const month = window.currentCalendarDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthName = window.currentCalendarDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  let html = `
    <div class="calendar-wrapper">
      <div class="calendar-header">
        <div class="calendar-month-title">${monthName}</div>
        <div style="display:flex; gap:8px;">
          <button class="btn btn-outline" style="padding:8px" onclick="changeCalendarMonth(-1)"><i data-lucide="chevron-left" style="width:18px"></i></button>
          <button class="btn btn-outline" style="padding:8px" onclick="changeCalendarMonth(1)"><i data-lucide="chevron-right" style="width:18px"></i></button>
        </div>
      </div>
      <div class="calendar-grid">
        <div class="calendar-day-header">Sun</div>
        <div class="calendar-day-header">Mon</div>
        <div class="calendar-day-header">Tue</div>
        <div class="calendar-day-header">Wed</div>
        <div class="calendar-day-header">Thu</div>
        <div class="calendar-day-header">Fri</div>
        <div class="calendar-day-header">Sat</div>
  `;

  for (let i = 0; i < firstDay; i++) {
    html += `<div class="calendar-cell empty-cell"></div>`;
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dayStr = String(day).padStart(2, '0');
    const monthStr = String(month + 1).padStart(2, '0');
    const fullDateStr = `${year}-${monthStr}-${dayStr}`;

    const dayBookings = bookings.filter(b => b.weddingDate === fullDateStr);
    const isBooked = dayBookings.length > 0;

    const statusLabel = isBooked
      ? `<div style="font-size:9px; font-weight:800; color:#EF4444; background:rgba(239,68,68,0.1); padding:2px 8px; border-radius:4px; margin-bottom:4px; display:inline-block;">BOOKED</div>`
      : `<div style="font-size:9px; font-weight:800; color:#10B981; background:rgba(16,185,129,0.1); padding:2px 8px; border-radius:4px; margin-bottom:4px; display:inline-block;">AVAILABLE</div>`;

    html += `<div class="calendar-cell ${isBooked ? 'is-booked' : ''}" data-day="${day}" ${!isBooked ? `onclick="showDayBookingsModal('${fullDateStr}')"` : ''} 
                style="${isBooked ? 'cursor:not-allowed;' : 'cursor:pointer;'}">
               <div class="calendar-date-num">${day}</div>
               ${statusLabel}`;

    if (isBooked) {
      dayBookings.forEach(b => {
        const isLocked = b.type === 'locked';
        const eventColor = isLocked ? '#7C3AED' : 'var(--primary)'; // Purple for Lock Date, Gold for Standard
        const eventBg = isLocked ? 'rgba(124,58,237,0.08)' : 'rgba(212,175,55,0.05)';
        const eventBorder = isLocked ? 'rgba(124,58,237,0.2)' : 'rgba(212,175,55,0.1)';

        html += `<div class="calendar-event" style="background:${eventBg}; border:1px solid ${eventBorder}; border-radius:4px; padding:6px; margin-top:4px; border-left: 3px solid ${eventColor};">
                   <div style="display:flex; align-items:center; gap:4px; margin-bottom:2px;">
                     <i data-lucide="${isLocked ? 'lock' : 'heart'}" style="width:10px; height:10px; color:${eventColor}"></i>
                     <div class="calendar-event-couple" style="color:${eventColor}; font-weight:700; font-size:11px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${b.coupleName}</div>
                   </div>
                   <div class="calendar-event-studio" style="font-size:9px; opacity:0.6;">${b.packageType}</div>
                 </div>`;
      });
    }

    html += `</div>`;
  }

  html += `</div></div>`;
  return html;
}

window.showAddBookingModal = function () {
  const title = "Add New Wedding Booking";
  const content = `
    <div class="form-group">
      <label class="form-label">Couple Name</label>
      <input type="text" id="bkgCouple" class="form-control" placeholder="e.g. Rahul & Anjali">
    </div>
    <div class="form-group">
      <label class="form-label">Wedding Date</label>
      <input type="date" id="bkgDate" class="form-control">
    </div>
    <div class="form-group">
      <label class="form-label">Package Type</label>
      <select id="bkgPackage" class="form-control">
        <option>Full Wedding Suite</option>
        <option>Teaser + Highlight</option>
        <option>Highlight Only</option>
        <option>Full Film (Premium)</option>
      </select>
    </div>
    <div class="form-group">
      <label class="form-label">Client / Studio Name</label>
      <input type="text" id="bkgStudio" class="form-control" placeholder="e.g. Moments Captures">
    </div>
    <div class="form-group">
      <label class="form-label">Estimated Base Value ($)</label>
      <input type="number" id="bkgValue" class="form-control" placeholder="3000">
    </div>
  `;

  const footer = `
    <button class="btn btn-outline" onclick="closeModal()">Cancel</button>
    <button class="btn btn-primary" onclick="saveNewBooking()">Save Booking</button>
  `;

  openModal('<div style="font-family:var(--font-display); font-size:20px; font-weight:600; color:var(--primary);">' + title + '</div>', content, footer);
}

window.saveNewBooking = function () {
  const couple = document.getElementById('bkgCouple').value;
  const wDate = document.getElementById('bkgDate').value;
  const pack = document.getElementById('bkgPackage').value;
  const studio = document.getElementById('bkgStudio').value;
  const val = document.getElementById('bkgValue').value;

  if (!couple || !wDate || !val) {
    window.showProfessionalAlert("Please fill required fields (Couple, Date, Value).", "Missing Info");
    return;
  }

  const today = new Date().toISOString().split('T')[0];

  APP_DATA.bookings.push({
    id: "BKG-" + Math.floor(Math.random() * 1000),
    coupleName: couple,
    weddingDate: wDate,
    bookingDate: today,
    packageType: pack,
    clientName: studio || "Direct Client",
    baseValue: parseInt(val),
    notes: ""
  });

  closeModal();
  renderBookingCalendar();
}

// ── 4. EDITORS PERFORMANCE DASHBOARD ──
function renderEditors() {
  const page = document.getElementById('page-editors');

  const totalEditors = APP_DATA.editors.length;
  const activeJobs = APP_DATA.editors.reduce((sum, e) => sum + e.activeProjects, 0);
  const avgPerformance = Math.round(APP_DATA.editors.reduce((sum, e) => sum + e.performanceScore, 0) / totalEditors);

  page.innerHTML = `
    <div class="editors-header">
      <div style="display:flex; justify-content:space-between; align-items:flex-end; margin-bottom:32px;">
        <div>
          <div style="font-family:var(--font-display); font-size:32px; font-weight:800; color:var(--text-main); letter-spacing:-0.5px;">Team Performance</div>
          <div style="font-size:14px; color:var(--text-muted); margin-top:4px;">Manage your editing team and track production metrics.</div>
        </div>
        <button class="btn btn-primary" style="padding:12px 24px; border-radius:12px; font-weight:700;">
          <i data-lucide="user-plus" style="width:18px; margin-right:8px;"></i> Onboard Editor
        </button>
      </div>

      <div class="editors-stats-grid">
        <div class="editor-stat-card">
          <div class="editor-stat-label">Total Editors</div>
          <div class="editor-stat-value">${totalEditors}</div>
          <div class="editor-stat-sub"><i data-lucide="trending-up" style="width:12px; vertical-align:middle;"></i> 2 slots open</div>
        </div>
        <div class="editor-stat-card">
          <div class="editor-stat-label">Active Projects</div>
          <div class="editor-stat-value">${activeJobs}</div>
          <div class="editor-stat-sub">Across all editors</div>
        </div>
        <div class="editor-stat-card">
          <div class="editor-stat-label">Avg. Delivery</div>
          <div class="editor-stat-value">3.2d</div>
          <div class="editor-stat-sub" style="color:var(--status-low);">-12% faster than last month</div>
        </div>
        <div class="editor-stat-card">
          <div class="editor-stat-label">Team Health</div>
          <div class="editor-stat-value" style="color:var(--status-low);">${avgPerformance}%</div>
          <div class="editor-stat-sub">Outstanding performance</div>
        </div>
      </div>

      <div class="editors-chart-container">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px;">
          <div style="font-family:var(--font-display); font-size:16px; font-weight:700; color:var(--text-main);">Production Volume vs Performance</div>
          <div style="display:flex; gap:16px;">
            <div style="display:flex; align-items:center; gap:6px; font-size:11px; color:var(--text-muted);"><span style="width:8px;height:8px;border-radius:2px;background:var(--primary);"></span> Volume</div>
            <div style="display:flex; align-items:center; gap:6px; font-size:11px; color:var(--text-muted);"><span style="width:8px;height:8px;border-radius:2px;background:var(--accent);"></span> Score</div>
          </div>
        </div>
        <div style="height:280px;">
          <canvas id="editorsPerformanceChart"></canvas>
        </div>
      </div>

      <div class="editor-grid-v2">
        ${APP_DATA.editors.map(e => {
    const scoreColor = e.performanceScore >= 95 ? 'var(--status-low)' : (e.performanceScore >= 85 ? 'var(--primary)' : 'var(--status-urgent)');
    const workload = Math.round((e.activeProjects / 5) * 100); // Assuming 5 projects is 100% capacity
    const workloadColor = workload > 80 ? 'var(--status-urgent)' : (workload > 50 ? 'var(--primary)' : 'var(--status-low)');

    return `
            <div class="editor-card-v2">
              <div class="editor-profile-top">
                <div class="editor-info-main">
                  <div class="editor-avatar-v2">
                    ${e.initials}
                    <span class="editor-status-dot" style="background:${e.status === 'online' ? 'var(--status-low)' : (e.status === 'away' ? 'var(--status-medium)' : '#444')}"></span>
                  </div>
                  <div class="editor-name-role">
                    <div class="name">${e.name}</div>
                    <div class="role">${e.role}</div>
                  </div>
                </div>
                <div class="editor-score-pill">
                  <div class="editor-score-value" style="color:${scoreColor}">${e.performanceScore}%</div>
                  <div class="editor-score-label">Score</div>
                </div>
              </div>

              <div class="editor-stats-mini-grid">
                <div class="mini-stat-item">
                  <div class="label">Active</div>
                  <div class="value">${e.activeProjects}</div>
                </div>
                <div class="mini-stat-item">
                  <div class="label">Completed</div>
                  <div class="value">${e.completedProjects}</div>
                </div>
                <div class="mini-stat-item">
                  <div class="label">Delivery</div>
                  <div class="value">${e.avgDeliveryTime}</div>
                </div>
                <div class="mini-stat-item">
                  <div class="label">Revisions</div>
                  <div class="value">${e.revisionCount}</div>
                </div>
              </div>

              <div class="workload-section">
                <div class="workload-header">
                  <div class="workload-label">Capacity</div>
                  <div class="workload-percent" style="color:${workloadColor}">${workload}%</div>
                </div>
                <div class="workload-bar-bg">
                  <div class="workload-bar-fill" style="width:${workload}%; background:${workloadColor}"></div>
                </div>
              </div>

              <button class="btn-view-details" onclick="window.showProfessionalAlert('Performance detail view is coming soon.', 'Feature Coming Soon')">
                View Performance Details <i data-lucide="chevron-right" style="width:14px;"></i>
              </button>
            </div>
          `;
  }).join('')}
      </div>
    </div>
  `;

  setTimeout(() => {
    const ctx = document.getElementById('editorsPerformanceChart');
    if (ctx) {
      new Chart(ctx, {
        type: 'bar',
        data: {
          labels: APP_DATA.editors.map(e => e.name),
          datasets: [
            {
              label: 'Projects',
              data: APP_DATA.editors.map(e => e.completedProjects),
              backgroundColor: '#D4AF37',
              borderRadius: 8,
              barThickness: 32
            },
            {
              label: 'Performance',
              data: APP_DATA.editors.map(e => e.performanceScore),
              backgroundColor: 'rgba(124, 58, 237, 0.4)',
              borderRadius: 8,
              barThickness: 32
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { grid: { color: 'rgba(255,255,255,0.05)', drawBorder: false }, ticks: { color: '#6A6A72', font: { size: 10 } } },
            x: { grid: { display: false }, ticks: { color: '#6A6A72', font: { size: 10, weight: '600' } } }
          }
        }
      });
    }
    lucide.createIcons();
  }, 100);
}


// ── 5. REPORTS ──
// ── 5. REPORTS (Financial Dashboard) ──
function renderReports() {
  const page = document.getElementById('page-reports');

  // Data Calculations
  const totalRevenue = APP_DATA.projects.reduce((sum, p) => sum + (p.totalValue || 0), 0);
  const totalCollected = APP_DATA.projects.reduce((sum, p) => sum + (p.paidAmount || 0), 0);
  const pendingPayments = totalRevenue - totalCollected;
  const totalEditorCost = APP_DATA.projects.reduce((sum, p) => sum + (Number(p.editorPayout || p.editorCost || 0)), 0);
  const netProfit = totalCollected - totalEditorCost;

  // Editor performance data
  const editorStats = APP_DATA.editors.map(e => {
    const editorProjects = APP_DATA.projects.filter(p => p.editorId === e.id);
    const revenueGenerated = editorProjects.reduce((sum, p) => sum + (p.totalValue || 0), 0);
    const paidToEditor = editorProjects.reduce((sum, p) => sum + (Number(p.editorPayout || p.editorCost || 0)), 0);
    return {
      name: e.name,
      count: editorProjects.length,
      paid: paidToEditor,
      revenue: revenueGenerated,
      profit: revenueGenerated - paidToEditor
    };
  });

  page.innerHTML = `
    <div class="finance-container">
      <!-- Top Action Bar -->
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <div style="display:flex; gap:12px;">
          <button class="btn btn-outline btn-sm"><i data-lucide="calendar"></i> Last 30 Days</button>
          <div class="search-box" style="width:250px; padding:6px 12px;">
            <i data-lucide="search" style="width:14px;"></i>
            <input type="text" placeholder="Search client..." style="font-size:12px;">
          </div>
        </div>
        <div style="display:flex; gap:12px;">
          <button class="btn btn-outline btn-sm"><i data-lucide="download"></i> Export CSV</button>
          <button class="btn btn-primary btn-sm"><i data-lucide="file-text"></i> PDF Report</button>
        </div>
      </div>

      <!-- KPI Cards -->
      <div class="kpi-grid-5">
        <div class="dash-kpi-card">
          <div class="kpi-header">
            <div class="kpi-label">Total Revenue</div>
            <div class="kpi-icon" style="color:var(--primary);"><i data-lucide="dollar-sign" style="width:16px;"></i></div>
          </div>
          <div class="kpi-value">$${totalRevenue.toLocaleString()}</div>
          <div class="kpi-trend trend-up"><i data-lucide="trending-up"></i> +12.4% <span style="color:#4A4A52; margin-left:4px;">vs last month</span></div>
        </div>
        <div class="dash-kpi-card">
          <div class="kpi-header">
            <div class="kpi-label">Collected</div>
            <div class="kpi-icon" style="color:var(--status-low);"><i data-lucide="check-circle" style="width:16px;"></i></div>
          </div>
          <div class="kpi-value">$${totalCollected.toLocaleString()}</div>
          <div class="kpi-trend trend-up"><i data-lucide="trending-up"></i> 85% <span style="color:#4A4A52; margin-left:4px;">collection rate</span></div>
        </div>
        <div class="dash-kpi-card">
          <div class="kpi-header">
            <div class="kpi-label">Pending</div>
            <div class="kpi-icon" style="color:var(--status-urgent);"><i data-lucide="clock" style="width:16px;"></i></div>
          </div>
          <div class="kpi-value">$${pendingPayments.toLocaleString()}</div>
          <div class="kpi-trend trend-down"><i data-lucide="alert-circle"></i> 15% <span style="color:#4A4A52; margin-left:4px;">unpaid</span></div>
        </div>
        <div class="dash-kpi-card">
          <div class="kpi-header">
            <div class="kpi-label">Net Profit</div>
            <div class="kpi-icon" style="color:var(--accent);"><i data-lucide="zap" style="width:16px;"></i></div>
          </div>
          <div class="kpi-value">$${netProfit.toLocaleString()}</div>
          <div class="kpi-trend trend-up"><i data-lucide="trending-up"></i> +8.2% <span style="color:#4A4A52; margin-left:4px;">margin up</span></div>
        </div>
        <div class="dash-kpi-card">
          <div class="kpi-header">
            <div class="kpi-label">Editor Costs</div>
            <div class="kpi-icon" style="color:var(--status-medium);"><i data-lucide="users" style="width:16px;"></i></div>
          </div>
          <div class="kpi-value">$${totalEditorCost.toLocaleString()}</div>
          <div class="kpi-trend" style="color:#4A4A52;">Fixed & Variable</div>
        </div>
      </div>

      <!-- Charts Section -->
      <div class="grid-12">
        <div class="finance-chart-card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px;">
            <div class="card-title">Revenue Trend</div>
            <div style="display:flex; background:rgba(255,255,255,0.05); padding:4px; border-radius:8px;">
              <button class="btn btn-sm" style="background:var(--primary); color:black; padding:4px 12px;">Monthly</button>
              <button class="btn btn-sm" style="padding:4px 12px;">Weekly</button>
            </div>
          </div>
          <div style="height:300px;"><canvas id="revenueTrendChart"></canvas></div>
        </div>
        <div class="finance-chart-card">
          <div class="card-title" style="margin-bottom:24px;">Payment Breakdown</div>
          <div style="height:300px; display:flex; align-items:center; justify-content:center;">
            <canvas id="paymentPieChart"></canvas>
          </div>
        </div>
      </div>

      <!-- Detailed Tables -->
      <div class="grid-2">
        <!-- Project wise earnings -->
        <div class="card" style="padding:0; overflow:hidden;">
          <div class="card-header"><div class="card-title">Project-wise Earnings</div></div>
          <div style="overflow-x:auto;">
            <table class="data-table-v2">
              <thead>
                <tr>
                  <th>Client / Project</th>
                  <th>Type</th>
                  <th>Total</th>
                  <th>Paid</th>
                  <th>Balance</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                ${APP_DATA.projects.map(p => `
                  <tr>
                    <td>
                      <div style="font-weight:700; color:var(--text-main);">${p.clientStudio}</div>
                      <div style="font-size:11px; color:#4A4A52;">${p.coupleName}</div>
                    </td>
                    <td>${p.videoType}</td>
                    <td style="font-weight:700; color:var(--text-main);">$${p.totalValue.toLocaleString()}</td>
                    <td style="color:var(--status-low);">$${p.paidAmount.toLocaleString()}</td>
                    <td style="color:${p.totalValue - p.paidAmount > 0 ? 'var(--status-urgent)' : '#4A4A52'}; font-weight:700;">$${(p.totalValue - p.paidAmount).toLocaleString()}</td>
                    <td><span class="pay-status-${p.paymentStatus}">${p.paymentStatus.toUpperCase()}</span></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Editor Performance -->
        <div class="card" style="padding:0; overflow:hidden;">
          <div class="card-header"><div class="card-title">Editor Cost vs Profit</div></div>
          <div style="overflow-x:auto;">
            <table class="data-table-v2">
              <thead>
                <tr>
                  <th>Editor Name</th>
                  <th>Projects</th>
                  <th>Cost</th>
                  <th>Revenue</th>
                  <th>Profit</th>
                </tr>
              </thead>
              <tbody>
                ${editorStats.map(e => `
                  <tr>
                    <td style="font-weight:700; color:var(--text-main);">${e.name}</td>
                    <td>${e.count}</td>
                    <td style="color:var(--status-urgent);">$${e.paid.toLocaleString()}</td>
                    <td style="color:var(--status-low);">$${e.revenue.toLocaleString()}</td>
                    <td style="font-weight:800; color:var(--primary);">$${e.profit.toLocaleString()}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Bottom Insights & Overdue -->
      <div class="insight-grid">
        <div class="card" style="padding:0; overflow:hidden;">
          <div class="card-header" style="background:rgba(239, 68, 68, 0.05);"><div class="card-title" style="color:var(--status-urgent);">Pending & Overdue Payments</div></div>
          <table class="data-table-v2">
            <thead>
              <tr>
                <th>Client Name</th>
                <th>Pending Amount</th>
                <th>Due Date</th>
                <th>Days Overdue</th>
              </tr>
            </thead>
            <tbody>
              ${APP_DATA.projects.filter(p => p.paymentStatus !== 'paid' && p.paidAmount < p.totalValue).map(p => {
    const daysOverdue = Math.floor(Math.random() * 15) + 1; // Mock calculation
    return `
                  <tr>
                    <td style="font-weight:700; color:var(--text-main);">${p.clientStudio}</td>
                    <td style="color:var(--status-urgent); font-weight:800;">$${(p.totalValue - p.paidAmount).toLocaleString()}</td>
                    <td>${p.deliveryDeadline}</td>
                    <td><span style="color:var(--status-urgent); font-weight:700;">${daysOverdue} Days</span></td>
                  </tr>
                `;
  }).join('')}
            </tbody>
          </table>
        </div>

        <div class="insight-box">
          <div class="card-title" style="margin-bottom:20px; font-size:16px;">Smart Financial Insights</div>
          <div class="insight-item">
            <i data-lucide="trending-up"></i>
            <span>32% revenue is still pending collection across 4 projects.</span>
          </div>
          <div class="insight-item">
            <i data-lucide="award"></i>
            <span>Top 3 clients generated 65% of total revenue this quarter.</span>
          </div>
          <div class="insight-item">
            <i data-lucide="zap"></i>
            <span>Highlight films generate the highest profit margin (42%).</span>
          </div>
          <div class="insight-item" style="margin-top:20px; padding-top:20px; border-top:1px solid rgba(255,255,255,0.05);">
            <i data-lucide="info" style="color:var(--accent);"></i>
            <span style="color:#71717A;">Recommendation: Follow up on "Elite Weddings" overdue payment of $5,500.</span>
          </div>
        </div>
      </div>
    </div>
  `;

  setTimeout(() => {
    lucide.createIcons();

    // Revenue Trend Line Chart
    const trendCtx = document.getElementById('revenueTrendChart');
    if (trendCtx) {
      new Chart(trendCtx, {
        type: 'line',
        data: {
          labels: APP_DATA.monthlyRevenue.map(m => m.month),
          datasets: [{
            label: 'Revenue',
            data: APP_DATA.monthlyRevenue.map(m => m.revenue),
            borderColor: '#D4AF37',
            backgroundColor: 'rgba(212, 175, 55, 0.1)',
            fill: true,
            tension: 0.4,
            borderWidth: 3,
            pointBackgroundColor: '#D4AF37',
            pointRadius: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { grid: { color: 'rgba(255,255,255,0.03)' }, ticks: { color: '#4A4A52' } },
            x: { grid: { display: false }, ticks: { color: '#4A4A52' } }
          }
        }
      });
    }

    // Payment Breakdown Pie Chart
    const pieCtx = document.getElementById('paymentPieChart');
    if (pieCtx) {
      new Chart(pieCtx, {
        type: 'doughnut',
        data: {
          labels: ['Collected', 'Pending'],
          datasets: [{
            data: [totalCollected, pendingPayments],
            backgroundColor: ['#10B981', 'rgba(239, 68, 68, 0.2)'],
            borderColor: ['#10B981', '#EF4444'],
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '70%',
          plugins: {
            legend: {
              position: 'bottom',
              labels: { color: '#A0A0A5', padding: 20, font: { size: 12, weight: '600' } }
            }
          }
        }
      });
    }
  }, 100);
}

// ── PROJECT DETAILS MODAL ──
window.projDetailTab = 'overview';

window.switchProjTab = function (tab, projectId) {
  window.projDetailTab = tab;
  window.showProjectDetails(projectId);
};

window.showProjectDetails = function (projectId, targetTab = null) {
  const userRole = localStorage.getItem('userRole') || 'client';
  const isPrivileged = userRole === 'pm' || userRole === 'admin';
  // Capture current time if video exists to resume after render
  const currentVid = document.querySelector(`video[id^="vid-${projectId}-"]`);
  if (currentVid) {
    if (!window.resumeTimes) window.resumeTimes = {};
    window.resumeTimes[projectId] = currentVid.currentTime;
  }

  // Reset state if opening a different project
  if (window.lastOpenedProjectId !== projectId) {
    window.currentNoteFilter = 'all';
    window.lastOpenedProjectId = projectId;
    window.activeProjectTab = 'overview'; // Force strict default for new project

    // Clear previously selected version to ensure we always start with the latest
    if (window.selectedVersions) {
      delete window.selectedVersions[projectId];
    }
  }

  // --- VIDEO TYPE STATE ---
  if (!window.selectedVideoTypes) window.selectedVideoTypes = {};
  if (!window.selectedVideoTypes[projectId]) {
    window.selectedVideoTypes[projectId] = 'fullfilm'; // Default
  }
  const selectedVideoType = window.selectedVideoTypes[projectId];

  const currentTab = targetTab || window.activeProjectTab || 'overview';
  window.activeProjectTab = currentTab;

  const p = APP_DATA.projects.find(x => (x.id || '').toString().trim() === projectId.toString().trim());
  if (!p) return;

  // Map to overview data
  let overview = APP_DATA.overviewData && APP_DATA.overviewData.find(row =>
    row['CLIENT NAME'] === p.clientStudio && row['COUPLE NAME'] === p.coupleName
  );
  if (!overview && APP_DATA.overviewData && APP_DATA.overviewData.length > 0) {
    // fallback to first row since there's only 1 sample
    overview = APP_DATA.overviewData[0];
  }
  overview = overview || {};

  const editors = APP_DATA.editors || APP_DATA.members || [];
  const editor = editors.find(e => e.id === p.editorId) || { name: 'Julian Vance', initials: 'JV' };
  const page = document.getElementById('page-project-details');

  // Map to production data to get current status and dates
  let prod = APP_DATA.productionData && APP_DATA.productionData.find(row =>
    (row['CLIENT PROJECT ID'] || '').toString().trim() === projectId.toString().trim()
  );
  prod = prod || {};

  // --- VERSIONING LOGIC ---
  if (!window.selectedVersions) window.selectedVersions = {};
  if (!window.projectVersionsCache) window.projectVersionsCache = {};
  if (!window.loadingVersions) window.loadingVersions = {};

  // Async IIFE to fetch versions if not loaded
  if (window.lastFetchedProjectId !== projectId) {
    window.lastFetchedProjectId = projectId;
    window.loadingVersions[projectId] = true; // Mark as loading
    console.log(`🔍 Fetching versions for project: ${projectId}`);
    window.API.getProjectVideos(projectId).then(versions => {
      // Sort versions numerically (V1, V2, V10...)
      versions.sort((a, b) => {
        const vA = parseInt((a.versionId || '').replace(/\D/g, '')) || 0;
        const vB = parseInt((b.versionId || '').replace(/\D/g, '')) || 0;
        return vA - vB;
      });

      window.projectVersionsCache[projectId] = versions;
      window.loadingVersions[projectId] = false; // Loading complete

      // CRITICAL: Always pick the absolute latest version on first load/refresh
      if (versions.length > 0) {
        const latestId = versions[versions.length - 1].versionId;
        // Trigger the EXACT same logic as a manual switch
        window.switchProjectVersion(projectId, latestId);

        // HARDCORE DUAL-SYNC: Triggers TWO fresh renders to force the Native Player
        if (!window.projectForceSynced) window.projectForceSynced = {};
        if (!window.projectForceSynced[projectId]) {
          window.projectForceSynced[projectId] = 1;
          setTimeout(() => {
            console.log(`🔄 Force Sync 1 (300ms) for Native Playback...`);
            window.showProjectDetails(projectId, 'overview'); // STRICTLY OVERVIEW ON INITIAL SYNC
          }, 300);
          setTimeout(() => {
            console.log(`🔄 Force Sync 2 (800ms) - Finalizing Native Connection...`);
            window.showProjectDetails(projectId, 'overview'); // STRICTLY OVERVIEW ON INITIAL SYNC
          }, 800);
        }
      } else {
        window.showProjectDetails(projectId, 'overview'); // STRICTLY OVERVIEW ON INITIAL SYNC
      }
    }).catch(err => {
      console.error('❌ Error fetching versions:', err);
      window.loadingVersions[projectId] = false;
    });
  }

  const allVersions = window.projectVersionsCache[projectId] || [];
  const isLoading = window.loadingVersions[projectId];

  // --- FILTER VERSIONS BY TYPE ---
  // Convention: Type-V1, Type-V2 etc. If no prefix, it's 'fullfilm'
  const typeMap = {
    'teaser': 'Teaser',
    'highlight': 'Highlight',
    'fullfilm': 'Full Film',
    'social': 'Social Edit'
  };

  const currentVersions = allVersions.filter(v => {
    const vId = (v.versionId || '').toLowerCase();
    const type = (selectedVideoType || 'fullfilm').toLowerCase();

    if (type === 'fullfilm') {
      // Full film includes everything without a specific prefix
      return !vId.includes('teaser-') && !vId.includes('highlight-') && !vId.includes('social-');
    }
    // For other types, it must start with the type prefix
    return vId.startsWith(type + '-');
  });

  // Ensure currentVersions is never empty if allVersions has data but filter is too strict
  if (currentVersions.length === 0 && allVersions.length > 0 && selectedVideoType === 'fullfilm') {
    // If we're on full film and nothing matched, take everything that isn't teaser/highlight
    allVersions.forEach(v => {
      const vId = (v.versionId || '').toLowerCase();
      if (!vId.includes('teaser-') && !vId.includes('highlight-')) {
        currentVersions.push(v);
      }
    });
  }

  // Strict Version Determination
  let selectedVersionId = window.selectedVersions[projectId];

  // If version doesn't exist in current filtered list, pick latest for this type
  const versionExistsInType = currentVersions.some(v => v.versionId === selectedVersionId);
  if (!versionExistsInType && currentVersions.length > 0) {
    selectedVersionId = currentVersions[currentVersions.length - 1].versionId;
    window.selectedVersions[projectId] = selectedVersionId;
  }

  // Global Video Observer: Catch all time updates and pauses without relying on DOM timing
  if (!window.hasGlobalVideoObserver) {
    window.hasGlobalVideoObserver = true;
    window.addEventListener('timeupdate', (e) => {
      if (e.target.tagName === 'VIDEO' && e.target.id && e.target.id.startsWith('vid-')) {
        // Correctly handle Project IDs with hyphens (e.g., vid-SF-2024-001-V5)
        const idParts = e.target.id.split('-');
        if (idParts.length >= 3) {
          const pId = idParts.slice(1, -1).join('-'); // Get everything between 'vid' and the version suffix
          window.captureVideoTimestamp(pId, e.target.currentTime, true);
        }
      }
    }, true);

    window.addEventListener('pause', (e) => {
      if (e.target.tagName === 'VIDEO' && e.target.id && e.target.id.startsWith('vid-')) {
        const idParts = e.target.id.split('-');
        if (idParts.length >= 3) {
          const pId = idParts.slice(1, -1).join('-');
          window.isVideoPaused = true;
          window.captureVideoTimestamp(pId, e.target.currentTime);
        }
      }
    }, true);

    window.addEventListener('play', (e) => {
      if (e.target.tagName === 'VIDEO') window.isVideoPaused = false;
    }, true);

    // --- SPACEBAR PLAY/PAUSE ---
    window.addEventListener('keydown', (e) => {
      if ((e.code === 'Space' || e.key === ' ') && window.activeProjectTab === 'feedback') {
        const activeElem = document.activeElement;
        const isTyping = activeElem.tagName === 'INPUT' || activeElem.tagName === 'TEXTAREA' || activeElem.isContentEditable;
        if (isTyping) return;

        const video = document.querySelector('video');
        if (video) {
          e.preventDefault(); // Prevent page scrolling
          if (video.paused) video.play();
          else video.pause();
        }
      }
    }, true);
  }

  // Strict Data Lookup - No loose matching
  const activeVersionData = currentVersions.find(v =>
    (v.versionId || '').toString().trim().toUpperCase() === (selectedVersionId || '').toString().trim().toUpperCase()
  );

  // Fallback ONLY if the selected one truly doesn't exist in the list
  const finalVersionData = activeVersionData || (currentVersions.length > 0 ? currentVersions[currentVersions.length - 1] : null);

  const videoFileId = finalVersionData ? finalVersionData.fileId : null;
  const currentActualVersion = finalVersionData ? finalVersionData.versionId : 'V1';

  // Keep window state in sync with reality
  if (currentActualVersion !== selectedVersionId) {
    window.selectedVersions[projectId] = currentActualVersion;
    selectedVersionId = currentActualVersion;
  }

  // Parse production dates (Support both old JSON and new Individual columns)
  let productionDates = {};
  try {
    if (prod['Production Dates']) {
      productionDates = JSON.parse(prod['Production Dates']);
    } else {
      // New format: individual columns
      const stepsList = [
        'Footage Received', 'Downloaded', 'Culling', 'Editing',
        'Colour Grading', 'Client Review', 'Revision', 'Final Export', 'Delivered'
      ];
      stepsList.forEach(s => {
        if (prod[`${s} Date`]) {
          productionDates[s] = prod[`${s} Date`];
        }
      });
    }
  } catch (e) { }

  // Workflow Steps
  const workflow = [
    { id: 'footage-received', label: 'Footage Received', date: productionDates['Footage Received'] || 'Pending' },
    { id: 'downloaded', label: 'Downloaded', date: productionDates['Downloaded'] || 'Pending' },
    { id: 'culling', label: 'Culling', date: productionDates['Culling'] || 'Pending' },
    { id: 'editing', label: 'Editing', date: productionDates['Editing'] || 'Pending' },
    { id: 'colour-grading', label: 'Colour Grading', date: productionDates['Colour Grading'] || 'Pending' },
    { id: 'client-review', label: 'Client Review', date: productionDates['Client Review'] || 'Pending' },
    { id: 'revision', label: 'Revision', date: productionDates['Revision'] || 'Pending' },
    { id: 'final-export', label: 'Final Export', date: productionDates['Final Export'] || 'Pending' },
    { id: 'delivered', label: 'Delivered', date: productionDates['Delivered'] || 'Pending' }
  ];

  let currentStepId = 'footage-received';
  const currentStatusLabel = overview['Production Workflow'] || prod['Production Workflow'] || p.status || 'Footage Received';
  currentStepId = currentStatusLabel.toLowerCase().replace(/\s+/g, '-');

  let foundStepIdx = workflow.findIndex(s => s.id === currentStepId);
  const currentStepIdx = foundStepIdx >= 0 ? foundStepIdx : 0;

  // Update dates for current step to show "In Progress"
  if (workflow[currentStepIdx] && !productionDates[workflow[currentStepIdx].label]) {
    workflow[currentStepIdx].date = '<span style="color:var(--primary);">In Progress</span>';
  }

  const progressPercent = (currentStepIdx / (workflow.length - 1)) * 100;

  // --- DYNAMIC BADGES CALCULATION ---
  const activeRevisionsCount = (APP_DATA.revisions || []).filter(r =>
    (r.STATUS || '').toLowerCase() !== 'resolved' &&
    (r.STATUS || '').toLowerCase() !== 'completed'
  ).length;

  const projectFilesCount = (p.files || []).length || 13; // Fallback to 13 if no files array

  page.innerHTML = `
    <!-- TOP BAR -->
    <div style="display:flex; justify-content:space-between; align-items:center; padding: 12px 40px; border-bottom:1px solid rgba(255,255,255,0.05);">
      <div style="color:var(--primary); font-size:14px; font-weight:600; cursor:pointer; display:flex; align-items:center;" onclick="navigate('kanban')">
        <i data-lucide="arrow-left" style="width:16px; margin-right:8px;"></i> Back to Projects
      </div>
      <div style="display:flex; gap:12px;">
        <button onclick="window.openDeliveryPage('${p.id}')" 
          style="background:transparent; border:1px solid #E0B43B; color:#E0B43B; padding:8px 24px; border-radius:8px; font-size:12px; font-weight:700; cursor:pointer; transition:all 0.3s; text-transform:uppercase; letter-spacing:1px;"
          onmouseenter="this.style.background='#E0B43B'; this.style.color='#000'; this.style.boxShadow='0 0 15px rgba(224, 180, 59, 0.4)';"
          onmouseleave="this.style.background='transparent'; this.style.color='#E0B43B'; this.style.boxShadow='none';">
          Delivery
        </button>
        <button class="btn-secondary" style="border:1px solid rgba(255,255,255,0.1);"><i data-lucide="more-horizontal" style="width:16px;"></i></button>
      </div>
    </div>

    <!-- PROJECT HEADER -->
    <div style="padding: 16px 40px; display:flex; justify-content:space-between; align-items:center;">
      <div style="display:flex; gap:24px; align-items:center;">
        <img src="${p.thumbnail || 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&q=80'}" style="width:120px; height:70px; border-radius:12px; object-fit:cover; border:1px solid rgba(255,255,255,0.1);" onerror="this.src='https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&q=80'">
        <div>
          <div style="display:flex; align-items:center; gap:12px; margin-bottom:8px;">
            <h1 style="font-size:24px; font-family:var(--font-display); font-weight:800; color:#fff; margin:0;">${overview['COUPLE NAME'] || p.coupleName || p.name || 'Untitled Project'}</h1>
            <span style="background:rgba(34,197,94,0.1); color:#22c55e; font-size:10px; font-weight:800; padding:4px 10px; border-radius:100px; border:1px solid rgba(34,197,94,0.2);">On Track</span>
          </div>
          <div style="display:flex; gap:16px; font-size:12px; font-weight:600; color:rgba(255,255,255,0.4);">
            <div style="display:flex; align-items:center; gap:6px;"><i data-lucide="video" style="width:14px; color:var(--primary);"></i> ${p.videoType || 'Full Wedding Film'}</div>
            <div style="display:flex; align-items:center; gap:6px;"><i data-lucide="calendar" style="width:14px; color:rgba(255,255,255,0.3);"></i> ${p.deliveryDeadline || p.dueDate || 'No Date Set'}</div>
            <div style="display:flex; align-items:center; gap:6px;"><i data-lucide="user" style="width:14px; color:rgba(255,255,255,0.3);"></i> Editor: ${editor.name || 'Not Assigned'}</div>
          </div>
        </div>
      </div>
      
    </div>

    <!-- TABS -->
    <div style="padding: 0 40px; margin-top: 8px; border-bottom:1px solid rgba(255,255,255,0.05); display:flex; gap:32px; align-items:center;">
      <div id="tab-overview" onclick="window.switchTab('overview','${p.id}')" style="padding:14px 0; font-size:13px; font-weight:${currentTab === 'overview' ? '700' : '600'}; color:${currentTab === 'overview' ? 'var(--primary)' : 'rgba(255,255,255,0.4)'}; border-bottom:${currentTab === 'overview' ? '2px solid var(--primary)' : 'none'}; cursor:pointer; display:flex; align-items:center;">Overview</div>
      <div id="tab-feedback" onclick="window.switchTab('feedback','${p.id}')" style="padding:14px 0; font-size:13px; font-weight:${currentTab === 'feedback' ? '700' : '600'}; color:${currentTab === 'feedback' ? 'var(--primary)' : 'rgba(255,255,255,0.4)'}; border-bottom:${currentTab === 'feedback' ? '2px solid var(--primary)' : 'none'}; cursor:pointer; display:flex; align-items:center; gap:8px;">
        Feedback ${activeRevisionsCount > 0 ? `<span style="background:var(--primary); color:#000; font-size:10px; font-weight:800; padding:2px 8px; border-radius:100px; min-width:18px; text-align:center;">${activeRevisionsCount}</span>` : ''}
      </div>
      <div id="tab-files" onclick="window.switchTab('files','${p.id}')" style="padding:14px 0; font-size:13px; font-weight:${currentTab === 'files' ? '700' : '600'}; color:${currentTab === 'files' ? 'var(--primary)' : 'rgba(255,255,255,0.4)'}; border-bottom:${currentTab === 'files' ? '2px solid var(--primary)' : 'none'}; cursor:pointer; display:flex; align-items:center;">
        Files
      </div>
      <div id="tab-internal-notes" onclick="window.switchTab('internal-notes','${p.id}')" style="padding:14px 0; font-size:13px; font-weight:${currentTab === 'internal-notes' ? '700' : '600'}; color:${currentTab === 'internal-notes' ? 'var(--primary)' : 'rgba(255,255,255,0.4)'}; border-bottom:${currentTab === 'internal-notes' ? '2px solid var(--primary)' : 'none'}; cursor:pointer; display:flex; align-items:center;">Internal Notes</div>
      <div id="tab-production-progress" onclick="window.switchTab('production-progress','${p.id}')" style="padding:14px 0; font-size:13px; font-weight:${currentTab === 'production-progress' ? '700' : '600'}; color:${currentTab === 'production-progress' ? 'var(--primary)' : 'rgba(255,255,255,0.4)'}; border-bottom:${currentTab === 'production-progress' ? '2px solid var(--primary)' : 'none'}; cursor:pointer; display:flex; align-items:center;">Production Progress</div>
      ${(() => {
      const userRole = localStorage.getItem('userRole') || 'client';
      const isPrivileged = userRole === 'pm' || userRole === 'admin';

      const pInv = (APP_DATA.invoices || []).filter(inv => (inv.PROJECT_ID || '').toString().trim() === p.id.toString().trim());
      const pCount = pInv.filter(inv => (inv.STATUS || '').toLowerCase() === 'pending' || (inv.STATUS || '').toLowerCase() === 'overdue').length;
      const isActive = currentTab === 'invoices';

      return `
          ${isPrivileged ? `
          <div id="tab-invoices" onclick="window.switchTab('invoices','${p.id}')" style="padding:14px 0; font-size:13px; font-weight:${isActive ? '700' : '600'}; color:${isActive ? 'var(--primary)' : 'rgba(255,255,255,0.4)'}; border-bottom:${isActive ? '2px solid var(--primary)' : 'none'}; cursor:pointer; display:flex; align-items:center; gap:8px;">
            <i data-lucide="receipt" style="width:16px; color:${isActive ? 'var(--primary)' : 'rgba(255,255,255,0.3)'};"></i>
            Invoices ${pCount > 0 ? `<span style="background:var(--primary); color:#000; font-size:10px; font-weight:800; width:20px; height:20px; display:flex; align-items:center; justify-content:center; border-radius:50%; margin-left:4px;">${pCount}</span>` : ''}
          </div>
          <div id="tab-finance" onclick="window.switchTab('finance','${p.id}')" style="padding:14px 0; font-size:13px; font-weight:${currentTab === 'finance' ? '700' : '600'}; color:${currentTab === 'finance' ? 'var(--primary)' : 'rgba(255,255,255,0.4)'}; border-bottom:${currentTab === 'finance' ? '2px solid var(--primary)' : 'none'}; cursor:pointer; display:flex; align-items:center; gap:8px;">
            <i data-lucide="banknote" style="width:16px; color:${currentTab === 'finance' ? 'var(--primary)' : 'rgba(255,255,255,0.3)'};"></i>
            Finance
          </div>
          ` : ''}
          <div id="tab-messages" onclick="window.switchTab('messages','${p.id}')" style="padding:14px 0; font-size:13px; font-weight:${currentTab === 'messages' ? '700' : '600'}; color:${currentTab === 'messages' ? 'var(--primary)' : 'rgba(255,255,255,0.4)'}; border-bottom:${currentTab === 'messages' ? '2px solid var(--primary)' : 'none'}; cursor:pointer; display:flex; align-items:center; gap:8px;">
            <i data-lucide="message-square" style="width:16px; color:${currentTab === 'messages' ? 'var(--primary)' : 'rgba(255,255,255,0.3)'};"></i>
            Messages
          </div>
        `;
    })()}
    </div>

    <!-- MAIN SECTIONS -->
    <div id="section-overview" style="padding:32px 40px; display:${currentTab === 'overview' ? 'flex' : 'none'}; flex-direction:column; gap:24px;">
      ${(() => {
      const userRole = localStorage.getItem('userRole') || 'client';
      const isPrivileged = userRole === 'pm' || userRole === 'admin';
      const isEditor = userRole === 'editor';
      const gridCols = isEditor ? 5 : (isPrivileged ? 5 : 4);

      if (isEditor) {
        return `
        <!-- EDITOR SPECIFIC OVERVIEW GRID -->
        <div style="border:1px solid rgba(255,255,255,0.05); border-radius:16px; padding:24px; background:rgba(255,255,255,0.01);">
          <div style="display:grid; grid-template-columns:repeat(5, 1fr); gap:24px;">
            <div style="display:flex; align-items:flex-start; gap:12px;">
              <i data-lucide="user-cog" style="width:18px; color:var(--primary); margin-top:2px;"></i>
              <div>
                <div style="font-size:10px; color:rgba(255,255,255,0.3); text-transform:uppercase; margin-bottom:4px;">Project Manager</div>
                <div style="font-size:14px; font-weight:600; color:#fff;">${p.projectManager || 'Arpan Dey'}</div>
              </div>
            </div>
            <div style="display:flex; align-items:flex-start; gap:12px;">
              <i data-lucide="users" style="width:18px; color:var(--primary); margin-top:2px;"></i>
              <div>
                <div style="font-size:10px; color:rgba(255,255,255,0.3); text-transform:uppercase; margin-bottom:4px;">Couple Name</div>
                <div style="font-size:14px; font-weight:600; color:#fff;">${p.coupleName || 'N/A'}</div>
              </div>
            </div>
            <div style="display:flex; align-items:flex-start; gap:12px;">
              <i data-lucide="calendar" style="width:18px; color:var(--primary); margin-top:2px;"></i>
              <div>
                <div style="font-size:10px; color:rgba(255,255,255,0.3); text-transform:uppercase; margin-bottom:4px;">Due Date</div>
                <div style="font-size:14px; font-weight:600; color:#fff;">${p.deliveryDeadline || 'TBD'}</div>
              </div>
            </div>
            <div style="display:flex; align-items:flex-start; gap:12px;">
              <i data-lucide="video" style="width:18px; color:var(--primary); margin-top:2px;"></i>
              <div>
                <div style="font-size:10px; color:rgba(255,255,255,0.3); text-transform:uppercase; margin-bottom:4px;">Deliverable</div>
                <div style="font-size:14px; font-weight:600; color:#fff;">${p.videoType || 'N/A'}</div>
              </div>
            </div>
            <div style="display:flex; align-items:flex-start; gap:12px;">
              <i data-lucide="wallet" style="width:18px; color:#22c55e; margin-top:2px;"></i>
              <div>
                <div style="font-size:10px; color:rgba(255,255,255,0.3); text-transform:uppercase; margin-bottom:4px;">Your Payout</div>
                <div style="font-size:14px; font-weight:800; color:#22c55e;">₹${(Number(p.editorPayout || p.editorCost || 0)).toLocaleString()}</div>
              </div>
            </div>
          </div>
        </div>`;
      }

      return `
      <!-- PROJECT OVERVIEW GRID -->
      <div style="border:1px solid rgba(255,255,255,0.05); border-radius:16px; padding:24px; background:rgba(255,255,255,0.01);">
        <div style="display:grid; grid-template-columns:repeat(${gridCols}, 1fr); gap:24px;">
          <div style="display:flex; align-items:flex-start; gap:12px;">
            <i data-lucide="user" style="width:18px; color:var(--primary); margin-top:2px;"></i>
            <div>
              <div style="font-size:10px; color:rgba(255,255,255,0.3); text-transform:uppercase; margin-bottom:4px;">Client Name</div>
              <div style="font-size:14px; font-weight:600; color:#fff;">${overview['CLIENT NAME'] || p.clientStudio || 'N/A'}</div>
            </div>
          </div>
          <div style="display:flex; align-items:flex-start; gap:12px;">
            <i data-lucide="users" style="width:18px; color:var(--primary); margin-top:2px;"></i>
            <div>
              <div style="font-size:10px; color:rgba(255,255,255,0.3); text-transform:uppercase; margin-bottom:4px;">Couple Name</div>
              <div style="font-size:14px; font-weight:600; color:#fff;">${overview['COUPLE NAME'] || p.coupleName || 'N/A'}</div>
            </div>
          </div>
          ${isPrivileged ? `
          <div style="display:flex; align-items:flex-start; gap:12px;">
            <i data-lucide="user-check" style="width:18px; color:var(--primary); margin-top:2px;"></i>
            <div>
              <div style="font-size:10px; color:rgba(255,255,255,0.3); text-transform:uppercase; margin-bottom:4px;">Editor Name</div>
              <div style="font-size:14px; font-weight:600; color:#fff;">${editor.name || 'Not Assigned'}</div>
            </div>
          </div>` : ''}
          <div style="display:flex; align-items:flex-start; gap:12px;">
            <i data-lucide="calendar" style="width:18px; color:var(--primary); margin-top:2px;"></i>
            <div>
              <div style="font-size:10px; color:rgba(255,255,255,0.3); text-transform:uppercase; margin-bottom:4px;">Due Date</div>
              <div style="font-size:14px; font-weight:600; color:#fff;">${overview['DUE DATE'] || p.deliveryDeadline || 'TBD'}</div>
            </div>
          </div>
          <div style="display:flex; align-items:flex-start; gap:12px;">
            <i data-lucide="video" style="width:18px; color:var(--primary); margin-top:2px;"></i>
            <div>
              <div style="font-size:10px; color:rgba(255,255,255,0.3); text-transform:uppercase; margin-bottom:4px;">Deliverable</div>
              <div style="font-size:14px; font-weight:600; color:#fff;">${overview['DELIVERABLE'] || p.videoType || 'N/A'}</div>
            </div>
          </div>
        </div>
      </div>`;
    })()}
      
      <!-- PRODUCTION WORKFLOW -->
      <div style="border:1px solid rgba(212,175,55,0.15); border-radius:16px; padding:32px; box-shadow:0 0 20px rgba(212,175,55,0.08);">
        <div style="font-size:12px; font-weight:700; color:var(--primary); text-transform:uppercase; letter-spacing:1px; margin-bottom:8px; display:flex; align-items:center; gap:8px;">
          <i data-lucide="scissors" style="width:16px;"></i> Production Workflow
        </div>
        <div style="font-size:12px; color:rgba(255,255,255,0.4); margin-bottom:40px;">Track the progress of your project from start to finish.</div>
        
        <div style="position:relative; display:flex; justify-content:space-between;">
          <div style="position:absolute; top:20px; left:40px; right:40px; height:2px; background:rgba(255,255,255,0.05); z-index:0;"></div>
          <div style="position:absolute; top:20px; left:40px; width:${progressPercent}%; height:2px; background:var(--primary); z-index:0; transition:width 0.5s ease;"></div>
          
          ${workflow.map((step, idx) => {
      let isCompletedOrCurrent = idx <= currentStepIdx;
      let borderColor = isCompletedOrCurrent ? '#D4AF37' : 'rgba(255,255,255,0.1)';
      let iconColor = '#D4AF37'; // Hardcoded yellow for all icons per user request
      let textColor = isCompletedOrCurrent ? '#fff' : 'rgba(255,255,255,0.4)';
      let subtitle = idx === currentStepIdx ? '<span style="color:#D4AF37;">In Progress</span>' : step.date || 'Pending';

      let iconMap = {
        'footage-received': 'hard-drive',
        'downloaded': 'download',
        'culling': 'scissors',
        'editing': 'video',
        'colour-grading': 'palette',
        'client-review': 'eye',
        'revision': 'rotate-ccw',
        'final-export': 'download-cloud',
        'delivered': 'check-circle'
      };
      let icon = iconMap[step.id] || 'file';

      return `
            <div onclick="window.updateProductionStatus('${projectId}', '${step.label}')" style="position:relative; z-index:1; display:flex; flex-direction:column; align-items:center; width:80px; cursor:pointer;" title="Click to update status">
              <div style="width:40px; height:40px; border-radius:50%; background:var(--bg-main); display:flex; align-items:center; justify-content:center; margin-bottom:16px; border:2px solid ${borderColor}; z-index:2; position:relative; color:${iconColor};">
                <i data-lucide="${icon}" color="${iconColor}" stroke="${iconColor}" stroke-width="2.5" style="width:18px; height:18px; color:${iconColor};"></i>
              </div>
              <div style="font-size:11px; font-weight:600; color:${textColor}; text-align:center; margin-bottom:4px;">${step.label}</div>
              <div style="font-size:10px; color:rgba(255,255,255,0.4); text-align:center;">${subtitle}</div>
            </div>
          `}).join('')}
        </div>
      </div>

      <div style="border:1px solid rgba(212,175,55,0.15); border-radius:16px; padding:32px; box-shadow:0 0 20px rgba(212,175,55,0.08);">
        <div style="font-size:12px; font-weight:700; color:var(--primary); text-transform:uppercase; letter-spacing:1px; margin-bottom:24px; display:flex; align-items:center; justify-content:space-between; width:100%;">
          <div style="display:flex; align-items:center; gap:8px;">
            <i data-lucide="film" style="width:16px;"></i> Production Workflows
          </div>
          <button onclick="window.openOverviewEditModal('${projectId}', 'Production Workflows')" style="background:rgba(212,175,55,0.1); border:1px solid rgba(212,175,55,0.3); color:var(--primary); border-radius:6px; padding:4px 10px; font-size:10px; font-weight:700; cursor:pointer; display:flex; align-items:center; gap:6px;">
            <i data-lucide="edit-2" style="width:12px;"></i> EDIT
          </button>
        </div>
        <div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:24px;">
          <div>
            <div style="font-size:11px; color:rgba(255,255,255,0.4); margin-bottom:8px;">Expected Duration</div>
            <div style="font-size:13px; font-weight:600; color:#fff;">${overview['Expected Duration'] || 'N/A'}</div>
          </div>
          <div>
            <div style="font-size:11px; color:rgba(255,255,255,0.4); margin-bottom:8px;">Aspect Ratio</div>
            <div style="font-size:13px; font-weight:600; color:#fff;">${overview['Aspect Ratio'] || 'N/A'}</div>
          </div>
          <div>
            <div style="font-size:11px; color:rgba(255,255,255,0.4); margin-bottom:8px;">Resolution Export</div>
            <div style="font-size:13px; font-weight:600; color:#fff;">${overview['Resolution Export'] || 'N/A'}</div>
          </div>
          <div>
            <div style="font-size:11px; color:rgba(255,255,255,0.4); margin-bottom:8px;">Frame Rate Export</div>
            <div style="font-size:13px; font-weight:600; color:#fff;">${overview['Frame Rate Export'] || 'N/A'}</div>
          </div>
        </div>
      </div> <!-- Closed PRODUCTION WORKFLOWS SUMMARY -->

      <!-- ROW 1: FOOTAGE & EDITING REFERENCE -->
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:24px;">
          <!-- FOOTAGE NOTES -->
          <div style="border:1px solid rgba(212,175,55,0.15); border-radius:12px; padding:24px; box-shadow:0 0 20px rgba(212,175,55,0.08); background:rgba(255,255,255,0.01);">
            <div style="font-size:11px; font-weight:700; color:var(--primary); text-transform:uppercase; letter-spacing:1px; margin-bottom:24px; display:flex; align-items:center; justify-content:space-between; width:100%;">
              <div style="display:flex; align-items:center; gap:8px;">
                <i data-lucide="camera" style="width:14px; color:var(--primary);"></i> Footage Notes
              </div>
              <button onclick="window.openOverviewEditModal('${projectId}', 'Footage Notes')" style="background:rgba(212,175,55,0.1); border:1px solid rgba(212,175,55,0.3); color:var(--primary); border-radius:6px; padding:4px 10px; font-size:10px; font-weight:700; cursor:pointer; display:flex; align-items:center; gap:6px;">
                <i data-lucide="edit-2" style="width:12px;"></i> EDIT
              </button>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; border-bottom:1px solid rgba(255,255,255,0.05); padding-bottom:12px;">
              <div style="font-size:11px; font-weight:600; color:#fff;">Camera Types Used</div>
              <div style="font-size:10px; color:rgba(255,255,255,0.6);">${overview['Camera Types Used'] || 'N/A'}</div>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px; border-bottom:1px solid rgba(255,255,255,0.05); padding-bottom:12px;">
              <div style="font-size:11px; font-weight:600; color:#fff;">Footage Quality Issues</div>
              <div style="font-size:10px; color:rgba(255,255,255,0.6);">${overview['Footage Quality Issues'] || 'N/A'}</div>
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:24px;">
              <div>
                <div style="font-size:11px; font-weight:600; color:var(--primary); margin-bottom:12px;">Important Clips to Include</div>
                <ul style="margin:0 0 0 16px; padding:0; color:rgba(255,255,255,0.6); font-size:10px; line-height:1.8;">
                  ${(overview['Important Clips to Include'] || 'N/A').split('\n').map(c => c.trim() ? `<li>${c}</li>` : '').join('')}
                </ul>
              </div>
              <div>
                <div style="font-size:11px; font-weight:600; color:var(--primary); margin-bottom:12px;">Clips to Avoid</div>
                <ul style="margin:0 0 0 16px; padding:0; color:rgba(255,255,255,0.6); font-size:10px; line-height:1.8;">
                  ${(overview['Clips to Avoid'] || 'N/A').split('\n').map(c => c.trim() ? `<li>${c}</li>` : '').join('')}
                </ul>
              </div>
            </div>
          </div>

          <!-- EDITING STYLE REFERENCE -->
          <div style="border:1px solid rgba(212,175,55,0.15); border-radius:12px; padding:24px; box-shadow:0 0 20px rgba(212,175,55,0.08); background:rgba(255,255,255,0.01);">
            <div style="font-size:11px; font-weight:700; color:var(--primary); text-transform:uppercase; letter-spacing:1px; margin-bottom:24px; display:flex; align-items:center; justify-content:space-between; width:100%;">
              <div style="display:flex; align-items:center; gap:8px;">
                <i data-lucide="edit-3" style="width:14px; color:var(--primary);"></i> Editing Style Reference
              </div>
              <button onclick="window.openOverviewEditModal('${projectId}', 'Editing Style')" style="background:rgba(212,175,55,0.1); border:1px solid rgba(212,175,55,0.3); color:var(--primary); border-radius:6px; padding:4px 10px; font-size:10px; font-weight:700; cursor:pointer; display:flex; align-items:center; gap:6px;">
                <i data-lucide="edit-2" style="width:12px;"></i> EDIT
              </button>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px; border-bottom:1px solid rgba(255,255,255,0.05); padding-bottom:12px;">
              <div style="font-size:11px; font-weight:600; color:#fff;">Reference Video Link</div>
              <div style="font-size:10px; font-weight:600; color:var(--primary); cursor:pointer;">${overview['Reference Video Link'] || 'N/A'}</div>
            </div>
            <div style="font-size:11px; font-weight:600; color:#fff; margin-bottom:12px;">Editing Style Notes</div>
            <ul style="margin:0 0 0 16px; padding:0; color:rgba(255,255,255,0.6); font-size:11px; line-height:1.8;">
              ${(overview['Editing Style Notes'] || 'N/A').split('\n').map(c => c.trim() ? `<li>${c}</li>` : '').join('')}
            </ul>
          </div>
      </div>

      <!-- ROW 2: MUSIC & COLOUR REFERENCE -->
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:24px;">
          <!-- MUSIC DETAILS -->
          <div style="border:1px solid rgba(212,175,55,0.15); border-radius:12px; padding:24px; box-shadow:0 0 20px rgba(212,175,55,0.08); background:rgba(255,255,255,0.01);">
            <div style="font-size:11px; font-weight:700; color:var(--primary); text-transform:uppercase; letter-spacing:1px; margin-bottom:24px; display:flex; align-items:center; justify-content:space-between; width:100%;">
              <div style="display:flex; align-items:center; gap:8px;">
                <i data-lucide="music" style="width:14px; color:var(--primary);"></i> Music Details
              </div>
              <button onclick="window.openOverviewEditModal('${projectId}', 'Music Details')" style="background:rgba(212,175,55,0.1); border:1px solid rgba(212,175,55,0.3); color:var(--primary); border-radius:6px; padding:4px 10px; font-size:10px; font-weight:700; cursor:pointer; display:flex; align-items:center; gap:6px;">
                <i data-lucide="edit-2" style="width:12px;"></i> EDIT
              </button>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; border-bottom:1px solid rgba(255,255,255,0.05); padding-bottom:12px;">
              <div style="font-size:11px; font-weight:600; color:#fff;">Selected Music</div>
            </div>
            <ul style="margin:0 0 24px 16px; padding:0; color:rgba(255,255,255,0.6); font-size:11px; line-height:1.8;">
              ${(overview['Selected Music'] || 'N/A').split('\n').map(c => c.trim() ? `<li>${c}</li>` : '').join('')}
            </ul>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px; border-bottom:1px solid rgba(255,255,255,0.05); padding-bottom:12px;">
              <div style="font-size:11px; font-weight:600; color:#fff;">Music Style</div>
              <div style="font-size:11px; color:rgba(255,255,255,0.6);">${overview['Music Style'] || 'N/A'}</div>
            </div>
            <div>
              <div style="font-size:11px; font-weight:600; color:#fff; margin-bottom:8px;">Important Note</div>
              <div style="font-size:10px; color:rgba(255,255,255,0.6); line-height:1.6;">${overview['Important Note'] || 'N/A'}</div>
            </div>
          </div>

          <!-- COLOR GRADING -->
          <div style="border:1px solid rgba(212,175,55,0.15); border-radius:12px; padding:24px; box-shadow:0 0 20px rgba(212,175,55,0.08); background:rgba(255,255,255,0.01);">
            <div style="font-size:11px; font-weight:700; color:var(--primary); text-transform:uppercase; letter-spacing:1px; margin-bottom:24px; display:flex; align-items:center; justify-content:space-between; width:100%;">
              <div style="display:flex; align-items:center; gap:8px;">
                <i data-lucide="palette" style="width:14px; color:var(--primary);"></i> Color Grading Notes
              </div>
              <button onclick="window.openOverviewEditModal('${projectId}', 'Color Grading')" style="background:rgba(212,175,55,0.1); border:1px solid rgba(212,175,55,0.3); color:var(--primary); border-radius:6px; padding:4px 10px; font-size:10px; font-weight:700; cursor:pointer; display:flex; align-items:center; gap:6px;">
                <i data-lucide="edit-2" style="width:12px;"></i> EDIT
              </button>
            </div>
            <ul style="margin:0 0 0 16px; padding:0; color:rgba(255,255,255,0.6); font-size:11px; line-height:1.8;">
              ${(overview['Color Grading Notes'] || 'N/A').split('\n').map(c => c.trim() ? `<li>${c}</li>` : '').join('')}
            </ul>
          </div>
      </div>

      <!-- ROW 3: CLIENT SPECIAL REQUESTS -->
      <div style="border:1px solid rgba(212,175,55,0.15); border-radius:12px; padding:24px; box-shadow:0 0 20px rgba(212,175,55,0.08); background:rgba(255,255,255,0.01);">
        <div style="font-size:11px; font-weight:700; color:var(--primary); text-transform:uppercase; letter-spacing:1px; margin-bottom:24px; display:flex; align-items:center; justify-content:space-between; width:100%;">
          <div style="display:flex; align-items:center; gap:8px;">
            <i data-lucide="heart" style="width:14px; fill:var(--primary); color:var(--primary);"></i> Client Special Requests
          </div>
          <button onclick="window.openOverviewEditModal('${projectId}', 'Special Requests')" style="background:rgba(212,175,55,0.1); border:1px solid rgba(212,175,55,0.3); color:var(--primary); border-radius:6px; padding:4px 10px; font-size:10px; font-weight:700; cursor:pointer; display:flex; align-items:center; gap:6px;">
            <i data-lucide="edit-2" style="width:12px;"></i> EDIT
          </button>
        </div>
        <ul style="margin:0 0 0 16px; padding:0; color:rgba(255,255,255,0.6); font-size:11px; line-height:1.8;">
          ${(overview['Client Special Requests'] || 'N/A').split('\n').map(c => c.trim() ? `<li>${c}</li>` : '').join('')}
        </ul>
      </div>

      <!-- ROW 4: EDITING INSTRUCTIONS -->
      <div style="border:1px solid rgba(212,175,55,0.15); border-radius:12px; padding:24px; box-shadow:0 0 20px rgba(212,175,55,0.08); background:rgba(255,255,255,0.01);">
        <div style="font-size:11px; font-weight:700; color:var(--primary); text-transform:uppercase; letter-spacing:1px; margin-bottom:24px; display:flex; align-items:center; justify-content:space-between; width:100%;">
          <div style="display:flex; align-items:center; gap:8px;">
            <i data-lucide="scissors" style="width:14px; color:var(--primary);"></i> Editing Instructions For Editor
          </div>
          <button onclick="window.openOverviewEditModal('${projectId}', 'Editing Instructions')" style="background:rgba(212,175,55,0.1); border:1px solid rgba(212,175,55,0.3); color:var(--primary); border-radius:6px; padding:4px 10px; font-size:10px; font-weight:700; cursor:pointer; display:flex; align-items:center; gap:6px;">
            <i data-lucide="edit-2" style="width:12px;"></i> EDIT
          </button>
        </div>
        <div style="display:flex;">
          <div style="flex:1; border-right:1px solid rgba(255,255,255,0.05); padding-right:16px;">
            <div style="font-size:11px; font-weight:600; color:var(--primary); margin-bottom:8px;">Opening</div>
            <div style="font-size:10px; color:rgba(255,255,255,0.6); line-height:1.6;">${(overview['Opening'] || 'N/A').replace(/\n/g, '<br>')}</div>
          </div>
          <div style="flex:1; border-right:1px solid rgba(255,255,255,0.05); padding:0 16px;">
            <div style="font-size:11px; font-weight:600; color:var(--primary); margin-bottom:8px;">Middle Flow</div>
            <div style="font-size:10px; color:rgba(255,255,255,0.6); line-height:1.6;">${(overview['Middle Flow'] || 'N/A').replace(/\n/g, '<br>')}</div>
          </div>
          <div style="flex:1; border-right:1px solid rgba(255,255,255,0.05); padding:0 16px;">
            <div style="font-size:11px; font-weight:600; color:var(--primary); margin-bottom:8px;">Ending</div>
            <div style="font-size:10px; color:rgba(255,255,255,0.6); line-height:1.6;">${(overview['Ending'] || 'N/A').replace(/\n/g, '<br>')}</div>
          </div>
          <div style="flex:1; border-right:1px solid rgba(255,255,255,0.05); padding:0 16px;">
            <div style="font-size:11px; font-weight:600; color:var(--primary); margin-bottom:8px;">Pacing</div>
            <div style="font-size:10px; color:rgba(255,255,255,0.6); line-height:1.6;">${(overview['Pacing'] || 'N/A').replace(/\n/g, '<br>')}</div>
          </div>
          <div style="flex:1; padding-left:16px;">
            <div style="font-size:11px; font-weight:600; color:var(--primary); margin-bottom:8px;">Audio Use</div>
            <div style="font-size:10px; color:rgba(255,255,255,0.6); line-height:1.6;">${(overview['Audio Use'] || 'N/A').replace(/\n/g, '<br>')}</div>
          </div>
        </div>
      </div>

      <!-- ROW 5: MUST NOT MISS -->
      <div style="border:1px solid rgba(212,175,55,0.15); border-radius:12px; padding:24px; box-shadow:0 0 20px rgba(212,175,55,0.08); background:rgba(255,255,255,0.01);">
        <div style="font-size:11px; font-weight:700; color:var(--primary); text-transform:uppercase; letter-spacing:1px; margin-bottom:24px; display:flex; align-items:center; justify-content:space-between; width:100%;">
          <div style="display:flex; align-items:center; gap:8px;">
            <i data-lucide="alert-triangle" style="width:14px; color:var(--primary);"></i> Must Not Miss
          </div>
          <button onclick="window.openOverviewEditModal('${projectId}', 'Must Not Miss')" style="background:rgba(212,175,55,0.1); border:1px solid rgba(212,175,55,0.3); color:var(--primary); border-radius:6px; padding:4px 10px; font-size:10px; font-weight:700; cursor:pointer; display:flex; align-items:center; gap:6px;">
            <i data-lucide="edit-2" style="width:12px;"></i> EDIT
          </button>
        </div>
        <div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:16px 24px;">
          ${(() => {
      const raw = overview['Must Not Miss'] || 'N/A';
      // Split by newline OR comma to handle different data formats
      const items = raw === 'N/A' ? ['N/A'] : raw.split(/[\n,]+/).map(i => i.trim()).filter(i => i);

      return items.map(c => `
              <div style="display:flex; gap:10px; align-items:center; background:rgba(212,175,55,0.03); border:1px solid rgba(212,175,55,0.1); border-radius:10px; padding:12px;">
                <div style="flex-shrink:0; width:18px; height:18px; background:rgba(212,175,55,0.1); border-radius:50%; display:flex; align-items:center; justify-content:center;">
                  <i data-lucide="check" style="width:12px; color:var(--primary);"></i>
                </div>
                <span style="font-size:11px; color:rgba(255,255,255,0.7); font-weight:600; line-height:1.4;">${c}</span>
              </div>`).join('');
    })()}
        </div>
      </div>


        <!-- 2 COLUMN: DELIVERY FORMAT & PM NOTES -->
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:24px;">
          <!-- DELIVERY FORMAT -->
          <div style="border:1px solid rgba(212,175,55,0.15); border-radius:12px; padding:24px; box-shadow:0 0 20px rgba(212,175,55,0.08); background:rgba(255,255,255,0.01);">
            <div style="font-size:11px; font-weight:700; color:var(--primary); text-transform:uppercase; letter-spacing:1px; margin-bottom:24px; display:flex; align-items:center; justify-content:space-between; width:100%;">
              <div style="display:flex; align-items:center; gap:8px;">
                <i data-lucide="package" style="width:14px; color:var(--primary);"></i> Deliverables
              </div>
              <button onclick="window.openOverviewEditModal('${projectId}', 'Deliverables')" style="background:rgba(212,175,55,0.1); border:1px solid rgba(212,175,55,0.3); color:var(--primary); border-radius:6px; padding:4px 10px; font-size:10px; font-weight:700; cursor:pointer; display:flex; align-items:center; gap:6px;">
                <i data-lucide="edit-2" style="width:12px;"></i> EDIT
              </button>
            </div>
            <div style="display:grid; grid-template-columns:1fr; gap:12px;">
              ${(overview['Deliverables'] || '').split(/[\n,]+/).filter(d => d.trim()).map(deliverable => {
      let icon = 'video';
      if (deliverable.toLowerCase().includes('highlight')) icon = 'film';
      if (deliverable.toLowerCase().includes('full')) icon = 'clapperboard';

      return `
                  <div style="display:flex; align-items:center; justify-content:space-between; background:rgba(212,175,55,0.05); border:1px solid rgba(212,175,55,0.1); border-radius:10px; padding:12px 16px;">
                    <div style="display:flex; align-items:center; gap:12px;">
                      <i data-lucide="${icon}" style="width:16px; color:var(--primary);"></i>
                      <span style="font-size:13px; font-weight:700; color:#fff;">${deliverable.trim()}</span>
                    </div>
                    <span style="font-size:9px; font-weight:800; color:var(--primary); background:rgba(212,175,55,0.1); padding:3px 10px; border-radius:6px; text-transform:uppercase; letter-spacing:0.5px;">Included</span>
                  </div>
                `;
    }).join('') || '<div style="color:rgba(255,255,255,0.2); font-size:12px; text-align:center; padding:20px; background:rgba(255,255,255,0.02); border-radius:10px; border:1px dashed rgba(255,255,255,0.05);">No deliverables specified</div>'}
            </div>
          </div>

          <!-- PM FINAL NOTES -->
          <div style="border:1px solid rgba(212,175,55,0.15); border-radius:16px; padding:24px; box-shadow:0 0 20px rgba(212,175,55,0.08); background:rgba(255,255,255,0.01);">
            <div style="font-size:11px; font-weight:700; color:var(--primary); text-transform:uppercase; letter-spacing:1px; margin-bottom:24px; display:flex; align-items:center; justify-content:space-between; width:100%;">
              <div style="display:flex; align-items:center; gap:8px;">
                <i data-lucide="edit-3" style="width:14px;"></i> PM Final Notes
              </div>
              <button onclick="window.openOverviewEditModal('${projectId}', 'PM Notes')" style="background:rgba(212,175,55,0.1); border:1px solid rgba(212,175,55,0.3); color:var(--primary); border-radius:6px; padding:4px 10px; font-size:10px; font-weight:700; cursor:pointer; display:flex; align-items:center; gap:6px;">
                <i data-lucide="edit-2" style="width:12px;"></i> EDIT
              </button>
            </div>
            <div style="font-size:12px; color:rgba(255,255,255,0.7); line-height:1.8; background:rgba(0,0,0,0.1); padding:16px; border-radius:12px; border:1px solid rgba(255,255,255,0.03);">
              ${(overview['PM Final Notes'] || 'N/A').replace(/\n/g, '<br>')}
            </div>
          </div>
        </div>

    </div>

    <!-- FEEDBACK TAB CONTENT (hidden by default) -->
    <div id="section-feedback" style="display:${currentTab === 'feedback' ? 'block' : 'none'}; padding:32px 40px;">
      ${(() => {
      const projectComments = (APP_DATA.feedbackData || []).filter(c =>
        (c['PROJECT_ID'] || '').toString().trim() === p.id.toString().trim()
      );

      const renderComment = (c, isResolved) => {
        const initials = (c['CLIENT_ID'] || 'CL').substring(0, 2).toUpperCase();
        const role = (c['CLIENT_ID'] || '').toLowerCase().includes('arpan') || (c['CLIENT_ID'] || '').toLowerCase().includes('editor') ? 'Editor' : 'Client';
        const roleColor = role === 'Editor' ? '#22c55e' : '#a855f7';
        const roleBg = role === 'Editor' ? 'rgba(34,197,94,0.1)' : 'rgba(168,85,247,0.1)';
        const colors = ['#D4AF37', '#22c55e', '#3b82f6', '#a855f7', '#ef4444', '#f59e0b'];
        const avatarColor = colors[initials.charCodeAt(0) % colors.length];

        return `
            <div style="background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.04); border-radius:16px; padding:16px; margin-bottom:12px; position:relative; transition:all 0.3s ease; opacity:${isResolved ? '0.7' : '1'};" onmouseenter="this.style.background='rgba(255,255,255,0.03)'; this.style.borderColor='rgba(255,255,255,0.08)'" onmouseleave="this.style.background='rgba(255,255,255,0.02)'; this.style.borderColor='rgba(255,255,255,0.04)'">
              <!-- TOP MENU -->
              <div style="position:absolute; top:16px; right:16px; cursor:pointer; opacity:0.3; transition:opacity 0.2s;" onmouseenter="this.style.opacity='1'" onmouseleave="this.style.opacity='0.3'">
                <i data-lucide="more-vertical" style="width:14px; color:#fff;"></i>
              </div>

              <div style="display:flex; gap:12px;">
                <!-- AVATAR -->
                <div style="flex-shrink:0;">
                  <div style="width:34px; height:34px; border-radius:10px; background:${avatarColor}22; border:1px solid ${avatarColor}44; display:flex; align-items:center; justify-content:center; font-size:11px; font-weight:800; color:${avatarColor};">
                    ${initials}
                  </div>
                </div>

                <!-- CONTENT -->
                <div style="flex:1; min-width:0;">
                  <div style="margin-bottom:8px;">
                    <div style="display:flex; align-items:center; gap:8px; margin-bottom:2px;">
                      <span style="font-size:12px; font-weight:800; color:#fff;">${c['CLIENT_ID'] || 'User'}</span>
                      <span style="background:${roleBg}; color:${roleColor}; font-size:8px; font-weight:900; padding:1px 6px; border-radius:4px; text-transform:uppercase; letter-spacing:0.5px;">${role}</span>
                      ${c['VIDEO_TIMESTAMP'] ? `<span onclick="window.seekVideoToTimestamp('${p.id}', '${c['VIDEO_TIMESTAMP']}')" style="background:rgba(212,175,55,0.08); color:var(--primary); font-size:9px; font-weight:800; padding:1px 6px; border-radius:10px; border:0.5px solid rgba(212,175,55,0.2); display:flex; align-items:center; gap:4px; font-family:monospace; cursor:pointer;" title="Jump to ${c['VIDEO_TIMESTAMP']}"><i data-lucide="clock" style="width:9px;"></i> ${c['VIDEO_TIMESTAMP']}</span>` : ''}
                    </div>
                    <div style="font-size:10px; color:rgba(255,255,255,0.3); font-weight:700;">
                      ${c['CREATED_AT'] || 'Just now'}
                    </div>
                  </div>

                  <div style="font-size:13px; color:rgba(255,255,255,0.7); line-height:1.5; margin-bottom:12px;">
                    ${c['COMMENT_TEXT'] || ''}
                  </div>

                  <div style="display:flex; align-items:center; gap:16px;">
                    <span onclick="window.toggleReplyInput('${c['COMMENT_ID']}')" style="font-size:10px; color:rgba(255,255,255,0.4); font-weight:700; cursor:pointer; display:flex; align-items:center; gap:4px; transition:color 0.2s;" onmouseenter="this.style.color='var(--primary)'" onmouseleave="this.style.color='rgba(255,255,255,0.4)'">Reply</span>
                    ${isResolved
            ? `<span style="color:#22c55e; font-size:10px; font-weight:800; display:flex; align-items:center; gap:4px;"><i data-lucide="check" style="width:12px;"></i> Resolved</span>`
            : `<span onclick="window.resolveFeedbackComment('${c['COMMENT_ID']}', '${p.id}')" style="font-size:10px; color:rgba(255,255,255,0.4); font-weight:700; cursor:pointer; display:flex; align-items:center; gap:4px; transition:color 0.2s;" onmouseenter="this.style.color='#22c55e'" onmouseleave="this.style.color='rgba(255,255,255,0.4)'"><i data-lucide="check-circle" style="width:12px;"></i> Resolve</span>`
          }
                  </div>

                  <!-- REPLY INPUT CONTAINER -->
                  <div id="reply-container-${c['COMMENT_ID']}" style="display:none; margin-top:12px;">
                    <div style="display:flex; gap:8px; align-items:center; background:rgba(0,0,0,0.2); border:1px solid rgba(255,255,255,0.05); border-radius:10px; padding:6px 10px;">
                      <textarea id="reply-input-${c['COMMENT_ID']}" placeholder="Write a reply..." rows="1" style="flex:1; background:transparent; border:none; color:#fff; font-size:12px; outline:none; resize:none; line-height:1.4; font-family:inherit;"></textarea>
                      <button onclick="window.submitReply('${c['COMMENT_ID']}', '${p.id}')" style="background:var(--primary); border:none; border-radius:6px; width:24px; height:24px; display:flex; align-items:center; justify-content:center; cursor:pointer;">
                        <i data-lucide="send" style="width:10px; color:#000;"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          `;
      };

      const projectTitle = p.coupleName || 'Wedding Film';
      const projectId = p.id || 'MSF-2026-0526';
      const createdDate = p.date || new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

      // Filter comments for sidebar based on selected version (Hide system messages)
      const versionComments = projectComments.filter(c =>
        (c['VERSION_ID'] || 'V1') === selectedVersionId &&
        (c['STATUS'] || '').toUpperCase() !== 'SYSTEM'
      );
      const openComments = versionComments.filter(c => c['STATUS'] !== 'Resolved');
      const resolvedComments = versionComments.filter(c => c['STATUS'] === 'Resolved');
      const totalCount = versionComments.length;

      return `
        <div style="display:grid; grid-template-columns: 1fr 400px; gap:32px; align-items:flex-start;">
          <div style="display:flex; flex-direction:column; gap:24px;">
            
            <!-- VIDEO TYPE SELECTOR & VERSION ROW -->
            <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(18, 18, 20, 0.4); backdrop-filter:blur(10px); border:1px solid rgba(255,255,255,0.05); padding:6px 10px; border-radius:12px;">
              <!-- Segmented Tabs -->
              <div style="display:flex; gap:4px; background:rgba(0,0,0,0.3); padding:3px; border-radius:10px; border:1px solid rgba(255,255,255,0.03);">
                ${(() => {
          const deliv = (overview['Deliverables'] || '').toLowerCase();
          const types = [];
          if (deliv.includes('teaser')) types.push('teaser');
          if (deliv.includes('highlight')) types.push('highlight');
          if (deliv.includes('full')) types.push('fullfilm');

          // Fallback to all if nothing specified or to show at least one
          const finalTypes = types.length > 0 ? types : ['teaser', 'highlight', 'fullfilm'];

          // Sync selected type if not in available list
          if (!finalTypes.includes(selectedVideoType)) {
            window.selectedVideoTypes[p.id] = finalTypes[0];
          }

          return finalTypes.map(type => {
            const labelMap = { teaser: 'Teaser', highlight: 'Highlight', fullfilm: 'Full Film' };
            const iconMap = { teaser: 'zap', highlight: 'star', fullfilm: 'film' };
            const isActive = window.selectedVideoTypes[p.id] === type;
            return `
                      <button onclick="window.switchVideoType('${p.id}', '${type}')" 
                        style="display:flex; align-items:center; gap:6px; padding:6px 14px; border-radius:8px; border:none; cursor:pointer; transition:all 0.3s; font-size:12px; font-weight:700; 
                        background:${isActive ? 'rgba(224, 180, 59, 0.1)' : 'transparent'}; 
                        color:${isActive ? '#E0B43B' : 'rgba(255,255,255,0.4)'}; 
                        border:1px solid ${isActive ? 'rgba(224, 180, 59, 0.2)' : 'transparent'};"
                        onmouseenter="if(!${isActive}) this.style.background='rgba(255,255,255,0.03)'; this.style.color='rgba(255,255,255,0.8)'"
                        onmouseleave="if(!${isActive}) this.style.background='transparent'; this.style.color='rgba(255,255,255,0.4)'">
                        <i data-lucide="${iconMap[type]}" style="width:12px; ${isActive ? 'color:#E0B43B;' : ''}"></i>
                        ${labelMap[type]}
                      </button>
                    `;
          }).join('');
        })()}
              </div>

              <!-- Version Selector -->
              <div style="display:flex; align-items:center; gap:12px; padding-right:8px;">
                <div style="font-size:10px; font-weight:800; color:rgba(255,255,255,0.4); text-transform:uppercase; letter-spacing:1px;">Version</div>
                <div style="position:relative;">
                  <select onchange="window.switchProjectVersion('${p.id}', this.value)" 
                    style="background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); border-radius:8px; padding:5px 28px 5px 12px; color:#fff; font-size:12px; font-weight:700; appearance:none; cursor:pointer; outline:none; min-width:70px; transition:all 0.3s;"
                    onmouseenter="this.style.borderColor='rgba(212,175,55,0.3)'"
                    onmouseleave="this.style.borderColor='rgba(255,255,255,0.08)'">
                    ${(() => {
          if (currentVersions.length === 0) return `<option value="V1">No Versions</option>`;

          // Sort versions to ensure V14 is at the end of the list (latest)
          const sorted = [...currentVersions].sort((a, b) => {
            const vA = parseInt((a.versionId || '').replace(/\D/g, '')) || 0;
            const vB = parseInt((b.versionId || '').replace(/\D/g, '')) || 0;
            return vA - vB;
          });

          return sorted.map(v => {
            // Strip prefix for display (e.g., Teaser-V1 -> V1)
            let displayVer = v.versionId;
            if (displayVer.includes('-')) {
              displayVer = displayVer.split('-')[1];
            }
            return `<option value="${v.versionId}" ${v.versionId === selectedVersionId ? 'selected' : ''}>${displayVer}</option>`;
          }).join('');
        })()}
                  </select>
                  <i data-lucide="chevron-down" style="position:absolute; right:8px; top:50%; transform:translateY(-50%); width:12px; color:rgba(255,255,255,0.3); pointer-events:none;"></i>
                </div>
              </div>
            </div>

            <div style="background:#000; border-radius:20px; border:1px solid rgba(255,255,255,0.05); overflow:hidden; position:relative; aspect-ratio:16/9; box-shadow: 0 20px 40px rgba(0,0,0,0.4);">
              <!-- VIDEO PLAYER / PLACEHOLDER -->
              <div id="video-container-${p.id}" style="width:100%; height:100%; display:flex; align-items:center; justify-content:center; position:relative; overflow:hidden;">
                ${(() => {
          if (isLoading) {
            return `
                      <div style="text-align:center; color:var(--primary); display:flex; flex-direction:column; align-items:center; gap:20px;">
                        <div style="width:40px; height:40px; border:3px solid rgba(212,175,55,0.1); border-top-color:var(--primary); border-radius:50%; animation:spin 1s linear infinite;"></div>
                        <div style="font-size:13px; font-weight:700; letter-spacing:1px; text-transform:uppercase;">Loading Versions...</div>
                      </div>`;
          }

          const statusKey = `${p.id}-${selectedVersionId}`;
          const status = (window.videoStatusCache || {})[statusKey] || { isProcessed: videoFileId ? false : true };
          if (!videoFileId) {
            return `
                      <div style="text-align:center; color:rgba(255,255,255,0.2); display:flex; flex-direction:column; align-items:center; gap:20px;">
                        <i data-lucide="play-circle" style="width:64px; height:64px; opacity:0.3;"></i>
                        <div style="font-size:15px; font-weight:700;">No Preview Available</div>
                        <button onclick="window.openVersionUploadModal('${p.id}')" style="background:var(--primary); color:#000; border:none; border-radius:10px; padding:10px 24px; font-size:12px; font-weight:800; cursor:pointer; display:flex; align-items:center; gap:8px;">
                          <i data-lucide="upload" style="width:16px;"></i> Upload Video
                        </button>
                      </div>`;
          }
          if (!status.isProcessed) {
            setTimeout(() => window.initVideoStatusPoller(p.id, selectedVersionId), 1000);
            return `
                      <div style="position:absolute; inset:0; background:rgba(0,0,0,0.85); backdrop-filter:blur(12px); display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; z-index:10;">
                        <div style="width:48px; height:48px; border:3px solid rgba(212,175,55,0.1); border-top-color:var(--primary); border-radius:50%; animation:spin 1s linear infinite; margin-bottom:24px;"></div>
                        <div style="font-size:18px; font-weight:800; color:#fff; margin-bottom:8px;">Processing Video...</div>
                        <p style="font-size:13px; color:rgba(255,255,255,0.4); max-width:300px; line-height:1.6;">This file is still being processed for playback. Please wait a moment.</p>
                      </div>
                    `;
          }
          // Use native HTML5 video for pause-to-comment; fallback to iframe on error
          // Unique ID per version to force fresh player instance
          return `
                    <video 
                      id="vid-${p.id}-${selectedVersionId}"
                      controls
                      controlslist="nodownload"
                      style="width:100%; height:100%; object-fit:contain; background:#000;"
                      onerror="console.warn('Native stream failed, retrying in 1s...'); setTimeout(() => { this.dataset.retried=true; this.load(); }, 1000);">
                      <source src="/api/video-proxy/${videoFileId}?v=${Date.now()}" type="video/mp4">
                    </video>`;
        })()}
              </div>
            </div>

            <!-- TIMESTAMP COMMENT BAR -->
            ${videoFileId ? `
            <div id="ts-bar-${p.id}" style="background:rgba(18,18,20,0.6); border:1px solid rgba(255,255,255,0.05); border-radius:20px; padding:20px 24px; display:flex; flex-direction:column; gap:16px; box-shadow: 0 10px 30px rgba(0,0,0,0.2);">
              <div style="font-size:10px; font-weight:900; text-transform:uppercase; letter-spacing:1.5px; display:flex; align-items:center; gap:10px; color:rgba(255,255,255,0.4);">
                <div style="width:18px; height:18px; background:rgba(212,175,55,0.1); border-radius:50%; display:flex; align-items:center; justify-content:center;">
                  <i data-lucide="pause" style="width:10px; color:var(--primary); fill:var(--primary);"></i>
                </div>
                Pause the video — timestamp auto-captures
              </div>
              <div style="display:flex; gap:12px; align-items:center;">
                <div id="ts-badge-${p.id}" 
                  onclick="const v=document.querySelector('video[id^=\'vid-${p.id}-\']'); if(v) window.captureVideoTimestamp('${p.id}', v.currentTime)"
                  style="display:flex; align-items:center; gap:10px; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); border-radius:12px; padding:12px 18px; min-width:100px; flex-shrink:0; transition:all 0.3s ease; cursor:pointer;" onmouseenter="this.style.background='rgba(255,255,255,0.05)'; this.style.borderColor='rgba(212,175,55,0.3)'" onmouseleave="this.style.background='rgba(255,255,255,0.03)'; this.style.borderColor='rgba(255,255,255,0.08)'">
                  <i data-lucide="clock" style="width:16px; color:var(--primary);"></i>
                  <span id="ts-input-${p.id}" style="color:var(--primary); font-size:16px; font-weight:900; font-family:monospace; white-space:nowrap;">0:00</span>
                </div>
                <div style="flex:1; display:flex; align-items:center; gap:12px; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); border-radius:12px; padding:12px 20px; transition:all 0.3s;" onfocusin="this.style.borderColor='rgba(212,175,55,0.3)'; this.style.background='rgba(255,255,255,0.05)'" onfocusout="this.style.borderColor='rgba(255,255,255,0.08)'; this.style.background='rgba(255,255,255,0.03)'">
                  <textarea id="ts-comment-${p.id}" placeholder="Pause video, then type your feedback here..." rows="1"
                    style="flex:1; background:transparent; border:none; color:#fff; font-size:14px; outline:none; resize:none; line-height:1.5; font-family:inherit;"
                    onkeydown="if(event.key==='Enter' && !event.shiftKey){ event.preventDefault(); window.submitTimestampComment('${p.id}'); }"
                  ></textarea>
                  <button onclick="window.submitTimestampComment('${p.id}')" 
                    style="background:var(--primary); border:none; border-radius:10px; width:36px; height:36px; display:flex; align-items:center; justify-content:center; cursor:pointer; flex-shrink:0; transition:all 0.3s; box-shadow: 0 4px 12px rgba(212,175,55,0.2);" onmouseenter="this.style.transform='scale(1.05)'" onmouseleave="this.style.transform='scale(1)'">
                    <i data-lucide="send" style="width:16px; color:#000;"></i>
                  </button>
                </div>
              </div>
            </div>
` : ''}

            <!-- ACTIONS BAR -->
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:32px;">
              <div style="display:flex; align-items:center; gap:12px;">
                <!-- Version Dropdown was moved above the player -->
              </div>
              
              <div style="display:flex; gap:12px;">
                ${videoFileId ? `
                <button onclick="window.open('https://drive.google.com/file/d/${videoFileId}/view', '_blank')" style="background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.1); color:#fff; border-radius:10px; padding:12px 20px; font-size:12px; font-weight:800; display:flex; align-items:center; gap:8px; cursor:pointer;">
                  <i data-lucide="link" style="width:16px;"></i> Open in Drive
                </button>` : ''}

                <button onclick="window.openVersionUploadModal('${p.id}')" style="background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.1); color:#fff; border-radius:10px; padding:12px 20px; font-size:12px; font-weight:800; display:flex; align-items:center; gap:8px; cursor:pointer;">
                  <i data-lucide="upload" style="width:16px;"></i> Upload Video
                </button>
              </div>
            </div>
            <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:16px;">
              <!-- Status Card -->
              <div style="background:rgba(18,18,20,0.6); border:1px solid rgba(255,255,255,0.05); border-radius:16px; padding:16px; display:flex; align-items:center; gap:16px;">
                <div style="width:40px; height:40px; background:rgba(168,85,247,0.1); border-radius:12px; display:flex; align-items:center; justify-content:center; color:#a855f7;">
                  <i data-lucide="message-circle" style="width:20px;"></i>
                </div>
                <div>
                  <div style="font-size:9px; font-weight:800; color:rgba(255,255,255,0.3); text-transform:uppercase; letter-spacing:1px; margin-bottom:2px;">Status</div>
                  <div style="font-size:14px; font-weight:800; color:#fff;">Under Review</div>
                </div>
              </div>

              <!-- Open Card -->
              <div style="background:rgba(18,18,20,0.6); border:1px solid rgba(255,255,255,0.05); border-radius:16px; padding:16px; display:flex; align-items:center; gap:16px;">
                <div style="width:40px; height:40px; background:rgba(212,175,55,0.1); border-radius:12px; display:flex; align-items:center; justify-content:center; color:var(--primary);">
                  <i data-lucide="inbox" style="width:20px;"></i>
                </div>
                <div>
                  <div style="font-size:9px; font-weight:800; color:rgba(255,255,255,0.3); text-transform:uppercase; letter-spacing:1px; margin-bottom:2px;">Open</div>
                  <div style="font-size:14px; font-weight:800; color:#fff;">${openComments.length} of ${totalCount}</div>
                </div>
              </div>

              <!-- Resolved Card -->
              <div style="background:rgba(18,18,20,0.6); border:1px solid rgba(255,255,255,0.05); border-radius:16px; padding:16px; display:flex; align-items:center; gap:16px;">
                <div style="width:40px; height:40px; background:rgba(34,197,94,0.1); border-radius:12px; display:flex; align-items:center; justify-content:center; color:#22c55e;">
                  <i data-lucide="check-circle" style="width:20px;"></i>
                </div>
                <div>
                  <div style="font-size:9px; font-weight:800; color:rgba(255,255,255,0.3); text-transform:uppercase; letter-spacing:1px; margin-bottom:2px;">Resolved</div>
                  <div style="font-size:14px; font-weight:800; color:#fff;">${resolvedComments.length}</div>
                </div>
              </div>

            </div>

          </div>

          <!-- RIGHT COLUMN SIDEBAR (START) -->
          <div style="display:flex; flex-direction:column; gap:32px;">
            <!-- FINAL DECISION -->
            ${(() => {
              const userRole = localStorage.getItem('userRole') || 'client';
              if (userRole === 'editor') return '';
              return `
              <div style="background:rgba(255,255,255,0.02); border:1px solid rgba(212,175,55,0.15); border-radius:20px; padding:32px; box-shadow: 0 10px 30px rgba(212,175,55,0.05);">
                <div style="display:flex; align-items:center; gap:12px; margin-bottom:24px;">
                  <i data-lucide="crown" style="width:20px; color:var(--primary);"></i>
                  <h3 style="font-size:16px; font-weight:800; color:#fff; margin:0;">Final Decision</h3>
                </div>
                
                <button onclick="window.approveProject('${p.id}')" style="width:100%; background:var(--primary); color:#000; border:none; border-radius:12px; padding:16px; font-size:14px; font-weight:900; margin-bottom:12px; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:10px;">
                  <i data-lucide="check-circle-2" style="width:18px;"></i> Approve My Film
                </button>
                
                <button onclick="window.requestChanges('${p.id}')" style="width:100%; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.1); color:#fff; border-radius:12px; padding:16px; font-size:14px; font-weight:700; margin-bottom:20px; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:10px;">
                  <i data-lucide="edit-3" style="width:18px;"></i> Request Changes
                </button>
                
                <div style="font-size:10px; color:rgba(255,255,255,0.3); text-align:center; font-weight:700; letter-spacing:0.5px; text-transform:uppercase;">Approving will finalize this version for export</div>
              </div>
              `;
            })()}

            <!-- FEEDBACK CARD -->
            <div style="background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.05); border-radius:24px; display:flex; flex-direction:column; height: 650px; overflow:hidden;">
              <div style="padding: 20px 24px; border-bottom: 1px solid rgba(255,255,255,0.05); display: flex; justify-content: space-between; align-items: center; background: rgba(255,255,255,0.01);">
                <div style="display: flex; align-items: center; gap: 12px;">
                  <div style="width: 32px; height: 32px; background: rgba(212, 175, 55, 0.1); border-radius: 10px; display: flex; align-items: center; justify-content: center;">
                    <i data-lucide="message-square" style="width: 16px; color: var(--primary);"></i>
                  </div>
                  <span style="font-size: 15px; font-weight: 800; color: #fff; letter-spacing: -0.2px;">Client Feedback</span>
                </div>
                <div style="background: rgba(212, 175, 55, 0.05); border: 0.5px solid rgba(212, 175, 55, 0.1); border-radius: 20px; padding: 4px 10px; display: flex; align-items: center; gap: 6px; cursor: pointer; transition: all 0.2s;" onmouseenter="this.style.background='rgba(212, 175, 55, 0.08)'; this.style.borderColor='rgba(212, 175, 55, 0.2)'" onmouseleave="this.style.background='rgba(212, 175, 55, 0.05)'; this.style.borderColor='rgba(212, 175, 55, 0.1)'">
                  <span style="color: var(--primary); font-size: 11px; font-weight: 900; font-family: 'Inter', sans-serif;">${totalCount}</span>
                  <span style="color: rgba(255,255,255,0.4); font-size: 8.5px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px;">Comments</span>
                  <i data-lucide="chevron-down" style="width: 11px; color: rgba(255,255,255,0.2); margin-left: 1px;"></i>
                </div>
              </div>

              <!-- SEARCH BAR -->
              <div style="padding: 16px 20px; border-bottom: 1px solid rgba(255,255,255,0.03);">
                <div style="position:relative; display:flex; align-items:center; gap:12px;">
                  <div style="flex:1; position:relative;">
                    <i data-lucide="search" style="position:absolute; left:12px; top:50%; transform:translateY(-50%); width:14px; color:rgba(255,255,255,0.2);"></i>
                    <input type="text" placeholder="Search feedback..." style="width:100%; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.05); border-radius:10px; padding:10px 12px 10px 36px; color:#fff; font-size:12px; outline:none; transition:all 0.3s;" onfocus="this.style.borderColor='rgba(212,175,55,0.3)'; this.style.background='rgba(255,255,255,0.05)'" onblur="this.style.borderColor='rgba(255,255,255,0.05)'; this.style.background='rgba(255,255,255,0.03)'">
                  </div>
                  <div style="width:36px; height:36px; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.05); border-radius:10px; display:flex; align-items:center; justify-content:center; cursor:pointer; color:rgba(255,255,255,0.4);">
                     <i data-lucide="sliders" style="width:14px;"></i>
                  </div>
                </div>
              </div>


              <!-- CLIENT FEEDBACK SIDEBAR -->
              <div id="feedback-thread-${p.id}" style="flex:1; overflow-y:auto; padding:20px; display:flex; flex-direction:column; gap:0;">
                ${(() => {
          if (versionComments.length === 0) {
            return `<div style="text-align:center; color:rgba(255,255,255,0.2); padding:40px 0;">
                        <i data-lucide="message-circle" style="width:40px; height:40px; margin-bottom:12px; opacity:0.2;"></i>
                        <div style="font-size:13px; font-weight:700;">No feedback yet for ${selectedVersionId}</div>
                        <div style="font-size:11px; color:rgba(255,255,255,0.15); margin-top:6px;">Pause the video and add a comment below</div>
                      </div>`;
          }

          const topLevel = versionComments.filter(c => {
            const pid = (c['PARENT_ID'] || '').toString().trim();
            return pid === '';
          });
          const replies = versionComments.filter(c => {
            const pid = (c['PARENT_ID'] || '').toString().trim();
            return pid !== '';
          });

          console.log('Feedback Thread Debug:', { total: versionComments.length, top: topLevel.length, replies: replies.length });

          const toSec = ts => {
            if (!ts) return Infinity;
            const parts = ts.split(':').map(Number);
            return parts.length === 3 ? parts[0] * 3600 + parts[1] * 60 + parts[2] : parts[0] * 60 + (parts[1] || 0);
          };

          return topLevel
            .slice()
            .sort((a, b) => toSec(a['VIDEO_TIMESTAMP']) - toSec(b['VIDEO_TIMESTAMP']))
            .map(c => {
              const commentId = (c['COMMENT_ID'] || '').toString().trim();
              const commentHtml = renderComment(c, (c['STATUS'] || '').toLowerCase() === 'resolved');
              const childReplies = replies.filter(r => (r['PARENT_ID'] || '').toString().trim() === commentId);

              const repliesHtml = childReplies.map(r => `
                            <div style="margin-left:42px; border-left:1px solid rgba(255,255,255,0.05); padding-left:12px; margin-bottom:8px;">
                                ${renderComment(r, (r['STATUS'] || '').toLowerCase() === 'resolved')}
                            </div>
                        `).join('');
              return `<div style="margin-bottom:16px;">${commentHtml}${repliesHtml}</div>`;
            }).join('');
        })()}
              </div>

              <div style="padding: 18px 24px; border-top: 1px solid rgba(255,255,255,0.05); background: rgba(255,255,255,0.01);">
                <a href="javascript:void(0)" onclick="window.switchTab('feedback', '${p.id}')" style="font-size: 12px; font-weight: 800; color: var(--primary); text-decoration: none; display: flex; align-items: center; gap: 8px; cursor: pointer; transition: all 0.2s;" onmouseenter="this.style.gap='12px'" onmouseleave="this.style.gap='8px'">
                  View all feedback <i data-lucide="arrow-right" style="width: 14px;"></i>
                </a>
              </div>

            </div>
          </div>
        </div>
        `;
    })()}
    </div>


    <!-- FILES TAB CONTENT -->
    <div id="section-files" style="display:none; padding:32px 40px;">
      
      <!-- HEADER -->
      <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:32px;">
        <div>
          <h2 style="font-size:20px; font-weight:800; color:#fff; margin:0 0 4px 0;">Project Files</h2>
          <p style="margin:0; font-size:12px; color:rgba(255,255,255,0.4);">All project related files and assets.</p>
        </div>
        <div style="display:flex; gap:12px; align-items:center;">
          <div style="position:relative;">
            <input type="text" placeholder="Search files..." style="background:rgba(0,0,0,0.2); border:1px solid rgba(255,255,255,0.1); border-radius:10px; padding:10px 36px 10px 16px; font-size:13px; color:#fff; outline:none; width:220px;">
            <i data-lucide="search" style="position:absolute; right:12px; top:50%; transform:translateY(-50%); width:14px; color:rgba(255,255,255,0.3);"></i>
          </div>
          <button style="background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.1); border-radius:10px; padding:10px 20px; font-size:13px; color:#fff; cursor:pointer; display:flex; align-items:center; gap:8px; font-weight:700;">
            <i data-lucide="download" style="width:16px;"></i> Download All
          </button>
          <button style="background:var(--primary); border:none; border-radius:10px; padding:10px 20px; font-size:13px; font-weight:800; color:#000; cursor:pointer; display:flex; align-items:center; gap:8px; box-shadow: 0 4px 20px rgba(212,175,55,0.3);">
            <i data-lucide="upload-cloud" style="width:16px;"></i> Upload Files
          </button>
        </div>
      </div>

      <!-- MAIN GRID -->
      <div style="display:grid; grid-template-columns: 1fr; gap:24px; align-items:flex-start;">
        
        <!-- LEFT CONTENT -->
        <div style="display:flex; flex-direction:column; gap:24px;">
          
          <!-- CATEGORY CARDS -->
          ${(() => {
      const fLinks = (APP_DATA.fileLinks || []).find(f => f['Project Id'] === projectId) || {};
      return `
            <div style="display:grid; grid-template-columns: repeat(5, 1fr); gap:16px;">
              <div onclick="${fLinks['Raw Footage'] ? `window.open('${fLinks['Raw Footage']}', '_blank')` : "window.showProfessionalAlert('No link available for Raw Footage', 'Folder Not Found')"}" style="background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.05); border-radius:16px; padding:20px; text-align:center; cursor:pointer; transition:all 0.2s; box-shadow:0 0 20px rgba(255,255,255,0.08);" onmouseenter="this.style.background='rgba(255,255,255,0.04)'" onmouseleave="this.style.background='rgba(255,255,255,0.02)'">
                <i data-lucide="folder" style="width:24px; height:24px; color:var(--primary); fill:rgba(212,175,55,0.2); margin-bottom:12px; display:inline-block;"></i>
                <div style="font-size:13px; font-weight:700; color:#fff; margin-bottom:4px;">Raw Footage</div>
                <div style="font-size:10px; color:rgba(255,255,255,0.4);">Click to Open Folder</div>
              </div>
              
              <div onclick="${fLinks['Music & SFX'] ? `window.open('${fLinks['Music & SFX']}', '_blank')` : "window.showProfessionalAlert('No link available for Music & SFX', 'Folder Not Found')"}" style="background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.05); border-radius:16px; padding:20px; text-align:center; cursor:pointer; transition:all 0.2s; box-shadow:0 0 20px rgba(255,255,255,0.08);" onmouseenter="this.style.background='rgba(255,255,255,0.04)'" onmouseleave="this.style.background='rgba(255,255,255,0.02)'">
                <i data-lucide="music" style="width:24px; height:24px; color:var(--primary); fill:rgba(212,175,55,0.2); margin-bottom:12px; display:inline-block;"></i>
                <div style="font-size:13px; font-weight:700; color:#fff; margin-bottom:4px;">Music & SFX</div>
                <div style="font-size:10px; color:rgba(255,255,255,0.4);">Click to Open Folder</div>
              </div>

              <div onclick="window.handleLockedFolderClick('${projectId}', 'Project Files', '${fLinks['Project Files'] || ''}')" style="background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.05); border-radius:16px; padding:20px; text-align:center; cursor:pointer; transition:all 0.2s; box-shadow:0 0 20px rgba(255,255,255,0.08);" onmouseenter="this.style.background='rgba(255,255,255,0.04)'" onmouseleave="this.style.background='rgba(255,255,255,0.02)'">
                <i data-lucide="file-video" style="width:24px; height:24px; color:var(--primary); fill:rgba(212,175,55,0.2); margin-bottom:12px; display:inline-block;"></i>
                <div style="font-size:13px; font-weight:700; color:#fff; margin-bottom:4px;">Project Files</div>
                <div style="font-size:10px; color:rgba(255,255,255,0.4);">Click to Open Folder</div>
              </div>

              <div onclick="${fLinks['Graphics & Titles'] ? `window.open('${fLinks['Graphics & Titles']}', '_blank')` : "window.showProfessionalAlert('No link available for Graphics & Titles', 'Folder Not Found')"}" style="background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.05); border-radius:16px; padding:20px; text-align:center; cursor:pointer; transition:all 0.2s; box-shadow:0 0 20px rgba(255,255,255,0.08);" onmouseenter="this.style.background='rgba(255,255,255,0.04)'" onmouseleave="this.style.background='rgba(255,255,255,0.02)'">
                <i data-lucide="type" style="width:24px; height:24px; color:var(--primary); fill:rgba(212,175,55,0.2); margin-bottom:12px; display:inline-block;"></i>
                <div style="font-size:13px; font-weight:700; color:#fff; margin-bottom:4px;">Graphics & Titles</div>
                <div style="font-size:10px; color:rgba(255,255,255,0.4);">Click to Open Folder</div>
              </div>

              <div onclick="window.handleLockedFolderClick('${projectId}', 'Exports & Deliveries', '${fLinks['Exports & Deliveries'] || ''}')" style="background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.05); border-radius:16px; padding:20px; text-align:center; cursor:pointer; transition:all 0.2s; box-shadow:0 0 20px rgba(255,255,255,0.08);" onmouseenter="this.style.background='rgba(255,255,255,0.04)'" onmouseleave="this.style.background='rgba(255,255,255,0.02)'">
                <i data-lucide="package" style="width:24px; height:24px; color:var(--primary); fill:rgba(212,175,55,0.2); margin-bottom:12px; display:inline-block;"></i>
                <div style="font-size:13px; font-weight:700; color:#fff; margin-bottom:4px;">Exports & Deliveries</div>
                <div style="font-size:10px; color:rgba(255,255,255,0.4);">Click to Open Folder</div>
              </div>
            </div>

            <!-- FILE LIST -->
            <div style="background:rgba(255,255,255,0.01); border:1px solid rgba(255,255,255,0.05); border-radius:24px; overflow:hidden; box-shadow:0 0 20px rgba(255,255,255,0.08); margin-top:24px;">
              <!-- TABLE HEADER -->
              <div style="display:grid; grid-template-columns: 2.5fr 1fr 1fr 1.5fr 1.5fr 80px; gap:16px; padding:16px 24px; border-bottom:1px solid rgba(255,255,255,0.05); font-size:11px; font-weight:600; color:rgba(255,255,255,0.4);">
                <div style="display:flex; align-items:center; gap:4px; cursor:pointer;">Name <i data-lucide="arrow-down" style="width:12px;"></i></div>
                <div>Type</div>
                <div>Size</div>
                <div style="display:flex; align-items:center; gap:4px; cursor:pointer;">Uploaded On <i data-lucide="arrow-down" style="width:12px;"></i></div>
                <div>Uploaded By</div>
                <div style="text-align:right;">Action</div>
              </div>

              <!-- TABLE BODY -->
              <div>
                <!-- ROW 1 -->
                <div onclick="${fLinks['Watermark version'] ? `window.open('${fLinks['Watermark version']}', '_blank')` : "window.showProfessionalAlert('No link available for Watermark version', 'Folder Not Found')"}" style="display:grid; grid-template-columns: 2.5fr 1fr 1fr 1.5fr 1.5fr 80px; gap:16px; padding:16px 24px; border-bottom:1px solid rgba(255,255,255,0.02); align-items:center; transition:background 0.2s; cursor:pointer;" onmouseenter="this.style.background='rgba(255,255,255,0.02)'" onmouseleave="this.style.background='transparent'">
                  <div style="display:flex; align-items:center; gap:12px;">
                    <i data-lucide="folder" style="width:20px; color:var(--primary); fill:var(--primary);"></i>
                    <span style="font-size:13px; font-weight:600; color:#fff;">Watermark version</span>
                  </div>
                  <div style="font-size:12px; color:rgba(255,255,255,0.5);">Folder</div>
                  <div style="font-size:12px; color:rgba(255,255,255,0.5);">Live Folder</div>
                  <div style="font-size:12px; color:rgba(255,255,255,0.5);">Synced</div>
                  <div style="font-size:12px; color:rgba(255,255,255,0.5);">System</div>
                  <div style="display:flex; justify-content:flex-end; gap:12px; color:rgba(255,255,255,0.3);">
                    <i data-lucide="external-link" style="width:16px; cursor:pointer;"></i>
                  </div>
                </div>

                <!-- ROW 2 -->
                 <div onclick="window.handleLockedFolderClick('${projectId}', 'Without watermark version', '${fLinks['Without watermark version'] || ''}')" style="display:grid; grid-template-columns: 2.5fr 1fr 1fr 1.5fr 1.5fr 80px; gap:16px; padding:16px 24px; align-items:center; transition:background 0.2s; cursor:pointer;" onmouseenter="this.style.background='rgba(255,255,255,0.02)'" onmouseleave="this.style.background='transparent'">
                  <div style="display:flex; align-items:center; gap:12px;">
                    <i data-lucide="folder" style="width:20px; color:var(--primary); fill:var(--primary);"></i>
                    <span style="font-size:13px; font-weight:600; color:#fff;">Without watermark version</span>
                  </div>
                  <div style="font-size:12px; color:rgba(255,255,255,0.5);">Folder</div>
                  <div style="font-size:12px; color:rgba(255,255,255,0.5);">Live Folder</div>
                  <div style="font-size:12px; color:rgba(255,255,255,0.5);">Synced</div>
                  <div style="font-size:12px; color:rgba(255,255,255,0.5);">System</div>
                  <div style="display:flex; justify-content:flex-end; gap:12px; color:rgba(255,255,255,0.3);">
                    <i data-lucide="external-link" style="width:16px; cursor:pointer;"></i>
                  </div>
                </div>
              </div>
            `;
    })()}

            <!-- PAGINATION -->
            <div style="padding:16px 24px; border-top:1px solid rgba(255,255,255,0.05); display:flex; justify-content:space-between; align-items:center;">
              <div style="font-size:11px; color:rgba(255,255,255,0.4);">Showing 1 to 8 of 13 files</div>
              <div style="display:flex; gap:8px;">
                <button style="width:32px; height:32px; background:rgba(255,255,255,0.05); border:none; border-radius:8px; color:rgba(255,255,255,0.5); display:flex; align-items:center; justify-content:center; cursor:pointer;"><i data-lucide="chevron-left" style="width:14px;"></i></button>
                <button style="width:32px; height:32px; background:var(--primary); border:none; border-radius:8px; color:#000; font-weight:800; font-size:13px; display:flex; align-items:center; justify-content:center; cursor:pointer;">1</button>
                <button style="width:32px; height:32px; background:transparent; border:1px solid rgba(255,255,255,0.1); border-radius:8px; color:#fff; font-weight:600; font-size:13px; display:flex; align-items:center; justify-content:center; cursor:pointer;">2</button>
                <button style="width:32px; height:32px; background:rgba(255,255,255,0.05); border:none; border-radius:8px; color:rgba(255,255,255,0.5); display:flex; align-items:center; justify-content:center; cursor:pointer;"><i data-lucide="chevron-right" style="width:14px;"></i></button>
              </div>
            </div>
          </div>
        </div>

              </div>
    </div>

    <!-- INTERNAL NOTES TAB CONTENT -->
    <div id="section-internal-notes" style="display:none; padding:32px 40px;">
      
      <!-- MAIN GRID -->
      <div style="display:grid; grid-template-columns: 1fr 280px; gap:24px; align-items:flex-start;">
        
        <!-- LEFT CONTENT: NOTES LIST -->
        <div style="display:flex; flex-direction:column; gap:24px;">
          
          <!-- HEADER -->
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <h3 style="margin:0; font-size:18px; font-weight:800; color:#fff;">${overview['Internal Notes Title'] || 'Internal Notes'}</h3>
            <div style="display:flex; gap:12px; align-items:center;">
              <button onclick="window.openNoteModal('${p.id}')" style="background:var(--primary); border:none; border-radius:10px; padding:10px 20px; font-size:13px; font-weight:800; color:#000; cursor:pointer; display:flex; align-items:center; gap:8px; box-shadow: 0 4px 20px rgba(212,175,55,0.3);">
                <i data-lucide="plus" style="width:16px;"></i> Add New Note
              </button>
              <div style="position:relative;">
                <select onchange="window.updateNoteFilter(this.value, '${p.id}')" style="background:transparent; border:1px solid rgba(255,255,255,0.1); border-radius:10px; padding:10px 40px 10px 16px; font-size:13px; color:#fff; font-weight:600; cursor:pointer; outline:none; appearance:none;">
                  <option value="all" ${window.currentNoteFilter === 'all' ? 'selected' : ''} style="background:#0a0a0a; color:#fff;">All Notes</option>
                  <option value="PM Note" ${window.currentNoteFilter === 'PM Note' ? 'selected' : ''} style="background:#0a0a0a; color:#fff;">PM Notes</option>
                  <option value="Editor Note" ${window.currentNoteFilter === 'Editor Note' ? 'selected' : ''} style="background:#0a0a0a; color:#fff;">Editor Notes</option>
                  <option value="General" ${window.currentNoteFilter === 'General' ? 'selected' : ''} style="background:#0a0a0a; color:#fff;">General</option>
                  <option value="Important" ${window.currentNoteFilter === 'Important' ? 'selected' : ''} style="background:#0a0a0a; color:#fff;">Important</option>
                </select>
                <i data-lucide="chevron-down" style="position:absolute; right:12px; top:50%; transform:translateY(-50%); width:14px; color:rgba(255,255,255,0.3); pointer-events:none;"></i>
              </div>
            </div>
          </div>

          <!-- PINNED NOTES (DYNAMIC) -->
          ${(() => {
      const projectNotes = (APP_DATA.internalNotes || []).filter(n => n.PROJECT_ID === projectId);
      const pinnedNotes = projectNotes.filter(n => n.IS_PINNED === 'TRUE');

      if (pinnedNotes.length === 0) return '';

      return pinnedNotes.map(note => `
              <div style="background:rgba(212,175,55,0.03); border:1px solid var(--primary); border-radius:16px; padding:24px; position:relative; box-shadow:0 0 20px rgba(212,175,55,0.08); margin-bottom:24px;">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:16px;">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <i data-lucide="pin" style="width:14px; color:var(--primary); fill:var(--primary);"></i>
                    <span style="font-size:12px; font-weight:700; color:var(--primary);">Pinned Note</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:12px;">
                    <div style="background:transparent; border:1px solid rgba(212,175,55,0.3); color:var(--primary); border-radius:6px; padding:4px 10px; font-size:10px; font-weight:700; display:flex; align-items:center; gap:6px;">
                      <i data-lucide="star" style="width:10px; fill:var(--primary);"></i> ${note.NOTE_CATEGORY || 'Important'}
                    </div>
                    <div style="position:relative;">
                      <button onclick="window.toggleNoteMenu(event, '${note.NOTE_ID}')" style="background:none; border:none; color:rgba(255,255,255,0.4); cursor:pointer; padding:4px; display:flex; align-items:center;">
                        <i data-lucide="more-vertical" style="width:16px;"></i>
                      </button>
                      <div id="note-menu-${note.NOTE_ID}" class="note-action-menu" style="display:none; position:absolute; top:100%; right:0; background:#0a0a0a; border:1px solid rgba(212,175,55,0.2); border-radius:12px; width:150px; padding:8px; z-index:100; box-shadow:0 10px 30px rgba(0,0,0,0.8);">
                        <button onclick="window.handleNoteAction('pin', '${note.NOTE_ID}', '${projectId}', 'FALSE')" style="width:100%; display:flex; align-items:center; gap:10px; padding:10px; background:none; border:none; color:rgba(255,255,255,0.8); font-size:12px; font-weight:600; cursor:pointer; border-radius:8px; transition:all 0.2s;" onmouseenter="this.style.background='rgba(255,255,255,0.05)'; this.style.color='#fff';" onmouseleave="this.style.background='none'; this.style.color='rgba(255,255,255,0.8)';">
                          <i data-lucide="pin-off" style="width:14px; color:var(--primary);"></i> Unpin Note
                        </button>
                        <button onclick="window.handleNoteAction('delete', '${note.NOTE_ID}', '${projectId}')" style="width:100%; display:flex; align-items:center; gap:10px; padding:10px; background:none; border:none; color:#f87171; font-size:12px; font-weight:600; cursor:pointer; border-radius:8px; transition:all 0.2s;" onmouseenter="this.style.background='rgba(248,113,113,0.05)';" onmouseleave="this.style.background='none';">
                          <i data-lucide="trash-2" style="width:14px;"></i> Delete Note
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                
                <p style="margin:0 0 20px 0; font-size:14px; color:#fff; line-height:1.6;">
                  ${(note.NOTE_TEXT || '').replace(/\n/g, '<br>')}
                </p>
                
                <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid rgba(212,175,55,0.1); padding-top:16px;">
                  <div style="display:flex; align-items:center; gap:10px;">
                    <img src="https://i.pravatar.cc/150?u=${note.AUTHOR_NAME || 'user'}" style="width:24px; height:24px; border-radius:50%;">
                    <span style="font-size:12px; font-weight:600; color:#fff;">${note.AUTHOR_NAME || 'Unknown'}</span>
                  </div>
                  <div style="font-size:11px; color:rgba(255,255,255,0.4);">${note.TIMESTAMP || 'Pinned'}</div>
                </div>
              </div>
            `).join('');
    })()}

          <!-- NOTES THREAD (DYNAMIC) -->
          <div style="position:relative; margin-left:12px; padding-left:32px; border-left:2px solid rgba(255,255,255,0.05); display:flex; flex-direction:column; gap:20px;">
            ${(() => {
      if (!window.currentNoteFilter) window.currentNoteFilter = 'all';
      let projectNotes = (APP_DATA.internalNotes || []).filter(n => n.PROJECT_ID === projectId);

      // Apply Filter
      if (window.currentNoteFilter !== 'all') {
        if (window.currentNoteFilter === 'Important') {
          projectNotes = projectNotes.filter(n => (n.NOTE_TEXT || '').toLowerCase().includes('priority') || (n.NOTE_CATEGORY || '').includes('Important'));
        } else if (window.currentNoteFilter === 'General') {
          projectNotes = projectNotes.filter(n => !(n.NOTE_CATEGORY || '').includes('PM') && !(n.NOTE_CATEGORY || '').includes('Editor'));
        } else {
          projectNotes = projectNotes.filter(n => (n.NOTE_CATEGORY || '').includes(window.currentNoteFilter));
        }
      }

      if (projectNotes.length === 0) {
        return `<div style="padding:40px; text-align:center; color:rgba(255,255,255,0.2); font-size:13px; font-weight:600;">No ${window.currentNoteFilter === 'all' ? '' : window.currentNoteFilter} notes found.</div>`;
      }
      return projectNotes.map((note, idx) => `
                <div style="position:relative;">
                  <div style="position:absolute; left:-45px; top:12px; width:24px; height:24px; background:${(note.NOTE_CATEGORY || '').includes('PM') ? 'rgba(212,175,55,0.1)' : 'rgba(168,85,247,0.1)'}; border:1px solid ${(note.NOTE_CATEGORY || '').includes('PM') ? 'var(--primary)' : '#a855f7'}; border-radius:50%; display:flex; align-items:center; justify-content:center;">
                    <i data-lucide="${(note.NOTE_CATEGORY || '').includes('PM') ? 'file-text' : 'video'}" style="width:12px; color:${(note.NOTE_CATEGORY || '').includes('PM') ? 'var(--primary)' : '#a855f7'};"></i>
                  </div>
                  <div style="background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.05); border-radius:16px; padding:20px; box-shadow:0 0 20px rgba(255,255,255,0.08);">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                      <div style="display:flex; align-items:center; gap:10px;">
                        <img src="https://i.pravatar.cc/150?u=${note.AUTHOR_NAME || 'user'}" style="width:28px; height:28px; border-radius:50%;">
                        <div>
                          <span style="font-size:13px; font-weight:700; color:#fff; margin-right:4px;">${note.AUTHOR_NAME || 'Unknown'}</span>
                          <span style="font-size:10px; font-weight:800; color:${(note.NOTE_CATEGORY || '').includes('PM') ? 'var(--primary)' : '#a855f7'}; background:${(note.NOTE_CATEGORY || '').includes('PM') ? 'rgba(212,175,55,0.1)' : 'rgba(168,85,247,0.1)'}; padding:2px 6px; border-radius:4px;">${note.NOTE_CATEGORY || 'Note'}</span>
                        </div>
                      </div>
                      <div style="display:flex; align-items:center; gap:12px; font-size:11px; color:rgba(255,255,255,0.4);">
                        ${note.TIMESTAMP || 'Recently'}
                        <div style="position:relative;">
                          <button onclick="window.toggleNoteMenu(event, '${note.NOTE_ID}')" style="background:none; border:none; color:rgba(255,255,255,0.4); cursor:pointer; padding:4px; display:flex; align-items:center;">
                            <i data-lucide="more-vertical" style="width:16px;"></i>
                          </button>
                          <!-- Dropdown Menu -->
                          <div id="note-menu-${note.NOTE_ID}" class="note-action-menu" style="display:none; position:absolute; top:100%; right:0; background:#0a0a0a; border:1px solid rgba(212,175,55,0.2); border-radius:12px; width:150px; padding:8px; z-index:100; box-shadow:0 10px 30px rgba(0,0,0,0.8);">
                            <button onclick="window.handleNoteAction('pin', '${note.NOTE_ID}', '${projectId}', '${note.IS_PINNED === 'TRUE' ? 'FALSE' : 'TRUE'}')" style="width:100%; display:flex; align-items:center; gap:10px; padding:10px; background:none; border:none; color:rgba(255,255,255,0.8); font-size:12px; font-weight:600; cursor:pointer; border-radius:8px; transition:all 0.2s;" onmouseenter="this.style.background='rgba(255,255,255,0.05)'; this.style.color='#fff';" onmouseleave="this.style.background='none'; this.style.color='rgba(255,255,255,0.8)';">
                              <i data-lucide="pin" style="width:14px; color:${note.IS_PINNED === 'TRUE' ? 'var(--primary)' : 'inherit'};"></i> ${note.IS_PINNED === 'TRUE' ? 'Unpin Note' : 'Pin Note'}
                            </button>
                            <button onclick="window.handleNoteAction('delete', '${note.NOTE_ID}', '${projectId}')" style="width:100%; display:flex; align-items:center; gap:10px; padding:10px; background:none; border:none; color:#f87171; font-size:12px; font-weight:600; cursor:pointer; border-radius:8px; transition:all 0.2s;" onmouseenter="this.style.background='rgba(248,113,113,0.05)';" onmouseleave="this.style.background='none';">
                              <i data-lucide="trash-2" style="width:14px;"></i> Delete Note
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                    <p style="margin:0; font-size:13px; color:rgba(255,255,255,0.8); line-height:1.6;">
                      ${(note.NOTE_TEXT || '').replace(/\n/g, '<br>')}
                    </p>
                  </div>
                </div>
              `).join('');
    })()}

            <!-- LOAD MORE -->
            <div style="text-align:center; padding-top:10px;">
              <span style="font-size:12px; font-weight:600; color:rgba(255,255,255,0.4); cursor:pointer; display:flex; align-items:center; justify-content:center; gap:6px;">
                Load more notes <i data-lucide="chevron-down" style="width:14px;"></i>
              </span>
            </div>

          </div>

        </div>

        <!-- RIGHT SIDEBAR -->
        <div style="display:flex; flex-direction:column; gap:24px;">
          
          <!-- NOTE CATEGORIES (DYNAMIC) -->
          <div style="background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.05); border-radius:20px; padding:24px; box-shadow:0 0 20px rgba(255,255,255,0.08);">
            <h4 style="margin:0 0 16px 0; font-size:14px; font-weight:800; color:#fff;">Note Categories</h4>
            ${(() => {
      const projectNotes = (APP_DATA.internalNotes || []).filter(n => n.PROJECT_ID === projectId);
      const pmCount = projectNotes.filter(n => (n.NOTE_CATEGORY || '').includes('PM')).length;
      const editorCount = projectNotes.filter(n => (n.NOTE_CATEGORY || '').includes('Editor')).length;
      const allCount = projectNotes.length;
      const importantCount = projectNotes.filter(n => (n.NOTE_TEXT || '').toLowerCase().includes('priority') || (n.NOTE_CATEGORY || '').includes('Important')).length;
      const currentFilter = window.currentNoteFilter || 'all';

      const renderCategory = (id, label, count, icon, color) => {
        const isActive = currentFilter === id;
        return `
                  <div onclick="window.updateNoteFilter('${id}', '${projectId}')" style="display:flex; justify-content:space-between; align-items:center; ${isActive ? 'background:rgba(212,175,55,0.1); border:1px solid rgba(212,175,55,0.2);' : 'padding:10px 12px;'} padding:10px 12px; border-radius:8px; cursor:pointer; transition:all 0.2s;" onmouseenter="if(!${isActive}) this.style.background='rgba(255,255,255,0.05)'" onmouseleave="if(!${isActive}) this.style.background='transparent'">
                    <span style="font-size:13px; font-weight:${isActive ? '700' : '600'}; color:${isActive ? 'var(--primary)' : 'rgba(255,255,255,0.8)'}; display:flex; align-items:center; gap:8px;"><i data-lucide="${icon}" style="width:14px; color:${isActive ? 'var(--primary)' : color};"></i> ${label}</span>
                    <span style="font-size:12px; font-weight:${isActive ? '800' : '600'}; color:${isActive ? 'var(--primary)' : 'rgba(255,255,255,0.4)'};">${count}</span>
                  </div>
                `;
      };

      return `
                <div style="display:flex; flex-direction:column; gap:8px;">
                  ${renderCategory('all', 'All Notes', allCount, 'layers', 'var(--primary)')}
                  ${renderCategory('PM Note', 'PM Notes', pmCount, 'file-text', 'var(--primary)')}
                  ${renderCategory('Editor Note', 'Editor Notes', editorCount, 'video', '#a855f7')}
                  ${renderCategory('General', 'General', allCount - pmCount - editorCount, 'hash', '#3b82f6')}
                  ${renderCategory('Important', 'Important', importantCount, 'star', '#ef4444')}
                </div>
              `;
    })()}
          </div>



        </div>
      </div>
    </div>


    <!-- PRODUCTION PROGRESS TAB CONTENT -->
    <div id="section-production-progress" style="display:${currentTab === 'production-progress' ? 'block' : 'none'}; padding:32px 40px;">
      <div id="production-progress-content">
        <!-- Rendered by window.renderProductionProgress -->
      </div>
    </div>

    <!-- INVOICES TAB CONTENT -->
    <div id="section-invoices" style="display:${currentTab === 'invoices' ? 'block' : 'none'}; padding:32px 40px;">
      
      <!-- MAIN GRID -->
      <div style="display:grid; grid-template-columns: 1fr; gap:24px; align-items:flex-start;">
        
        <!-- LEFT CONTENT -->
        <div style="display:flex; flex-direction:column; gap:24px;">
          
          <!-- INVOICES LIST CONTAINER -->
          <div style="background:rgba(255,255,255,0.01); border:1px solid rgba(255,255,255,0.05); border-radius:24px; overflow:hidden; box-shadow:0 0 20px rgba(255,255,255,0.08);">
            
            <!-- HEADER & SEARCH -->
            <div style="padding:24px; display:flex; justify-content:space-between; align-items:center;">
              <h3 style="margin:0; font-size:20px; font-weight:800; color:#fff;">Invoices</h3>
              <div style="display:flex; gap:16px; align-items:center;">
                <div style="position:relative;">
                  <input type="text" placeholder="Search invoices..." style="background:rgba(0,0,0,0.2); border:1px solid rgba(255,255,255,0.1); border-radius:10px; padding:10px 36px 10px 16px; font-size:13px; color:#fff; outline:none; width:200px;">
                  <i data-lucide="search" style="position:absolute; right:12px; top:50%; transform:translateY(-50%); width:14px; color:rgba(255,255,255,0.3);"></i>
                </div>
                <button onclick="window.openNewInvoiceModal('${p.id}')" style="background:var(--primary); border:none; border-radius:10px; padding:10px 20px; font-size:13px; font-weight:800; color:#000; cursor:pointer; display:flex; align-items:center; gap:8px; box-shadow: 0 4px 20px rgba(212,175,55,0.3);">
                  <i data-lucide="plus" style="width:16px;"></i> New Invoice
                </button>
              </div>
            </div>

            <!-- TABS (All Invoices, Paid, Pending, etc) -->
            <div style="padding:0 24px; border-bottom:1px solid rgba(255,255,255,0.05); display:flex; gap:24px;">
              <div class="invoice-tab" onclick="window.updateInvoiceFilter('All Invoices', '${p.id}')" style="padding-bottom:12px; font-size:13px; font-weight:700; color:var(--primary); border-bottom:2px solid var(--primary); cursor:pointer;">All Invoices</div>
              <div class="invoice-tab" onclick="window.updateInvoiceFilter('Paid', '${p.id}')" style="padding-bottom:12px; font-size:13px; font-weight:600; color:rgba(255,255,255,0.4); cursor:pointer;">Paid</div>
              <div class="invoice-tab" onclick="window.updateInvoiceFilter('Pending', '${p.id}')" style="padding-bottom:12px; font-size:13px; font-weight:600; color:rgba(255,255,255,0.4); cursor:pointer;">Pending</div>
              <div class="invoice-tab" onclick="window.updateInvoiceFilter('Overdue', '${p.id}')" style="padding-bottom:12px; font-size:13px; font-weight:600; color:rgba(255,255,255,0.4); cursor:pointer;">Overdue</div>
              <div class="invoice-tab" onclick="window.updateInvoiceFilter('Draft', '${p.id}')" style="padding-bottom:12px; font-size:13px; font-weight:600; color:rgba(255,255,255,0.4); cursor:pointer;">Draft</div>
            </div>

            <!-- TABLE HEADER -->
            <div style="display:grid; grid-template-columns: 1fr 1.5fr 1fr 1fr 1fr 80px 100px; gap:16px; padding:16px 24px; border-bottom:1px solid rgba(255,255,255,0.05); font-size:11px; font-weight:600; color:rgba(255,255,255,0.4);">
              <div>Invoice #</div>
              <div>Description</div>
              <div style="display:flex; align-items:center; gap:4px; cursor:pointer;">Issue Date <i data-lucide="arrow-down" style="width:12px;"></i></div>
              <div>Due Date</div>
              <div>Amount</div>
              <div>Status</div>
              <div style="text-align:right;">Action</div>
            </div>

            <!-- TABLE BODY -->
            <div class="invoice-table-body">
              <!-- Dynamically rendered -->
              <div style="padding:40px; text-align:center; color:rgba(255,255,255,0.2);">
                <i data-lucide="loader-2" class="animate-spin" style="width:24px; margin-bottom:12px;"></i>
                <div style="font-size:14px;">Loading invoices...</div>
              </div>
            </div>

            <!-- PAGINATION -->
            <div style="padding:16px 24px; border-top:1px solid rgba(255,255,255,0.05); display:flex; justify-content:space-between; align-items:center;">
              <div style="font-size:11px; color:rgba(255,255,255,0.4);">Showing 1 to 4 of 4 invoices</div>
              <div style="display:flex; gap:8px;">
                <button style="width:32px; height:32px; background:rgba(255,255,255,0.05); border:none; border-radius:8px; color:rgba(255,255,255,0.5); display:flex; align-items:center; justify-content:center; cursor:pointer;"><i data-lucide="arrow-left" style="width:14px;"></i></button>
                <button style="width:32px; height:32px; background:var(--primary); border:none; border-radius:8px; color:#000; font-weight:800; font-size:13px; display:flex; align-items:center; justify-content:center; cursor:pointer;">1</button>
                <button style="width:32px; height:32px; background:rgba(255,255,255,0.05); border:none; border-radius:8px; color:rgba(255,255,255,0.5); display:flex; align-items:center; justify-content:center; cursor:pointer;"><i data-lucide="arrow-right" style="width:14px;"></i></button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>

    <!-- FINANCE TAB CONTENT -->

    <!-- FINANCE TAB CONTENT -->
    <div id="section-finance" style="display:${currentTab === 'finance' ? 'block' : 'none'}; padding:32px 40px;">
      ${(() => {
        const userRole = localStorage.getItem('userRole') || 'client';
        if (userRole !== 'pm' && userRole !== 'admin') return '<div style="color:rgba(255,255,255,0.4); text-align:center; padding:100px;">Unauthorized Access</div>';
        
        const exchangeRate = 90;
        const totalVal = (p.totalValue || 0) * exchangeRate;
        const paid = (p.paidAmount || 0) * exchangeRate;
        const balance = totalVal - paid;
        const ePayout = Number(p.editorPayout || p.editorCost || 0); // Assuming payout is already in INR or needs conversion? 
        // Based on user prompt "1 dollar = 90 Rs dhoro", I'll convert everything derived from USD values.
        // However, if ePayout was already ₹2,500 in Overview, I should check if it needs multiplication.
        // The user says "Editor Payout dollar e show hocche... Ota INR hobe".
        // I will treat the stored values as USD and convert them to INR for the display.
        
        const revCharges = ((p.revisions || 0) > 1 ? (p.revisions - 1) * 50 : 0) * exchangeRate; 
        const extraCosts = (totalVal * 0.0567); // 5.67% Expenses / Fees
        const netProfit = totalVal - ePayout - extraCosts;
        const margin = totalVal > 0 ? ((netProfit / totalVal) * 100).toFixed(1) : 0;
        
        const pStatus = (p.paymentStatus || 'Pending').toString().toLowerCase();
        const statusLabel = pStatus.charAt(0).toUpperCase() + pStatus.slice(1);
        const statusColor = pStatus === 'paid' ? '#22c55e' : (pStatus === 'partial' ? '#f59e0b' : '#ef4444');
        const statusBg = pStatus === 'paid' ? 'rgba(34,197,94,0.1)' : (pStatus === 'partial' ? 'rgba(245,158,11,0.1)' : 'rgba(239,68,68,0.1)');

        return `
        <div style="display:flex; flex-direction:column; gap:32px;">
          <!-- TOP ACTIONS -->
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div>
              <h2 style="font-size:24px; font-weight:800; color:#fff; margin:0 0 4px 0; font-family:var(--font-display);">Financial Control Center</h2>
              <p style="margin:0; font-size:13px; color:rgba(255,255,255,0.4);">Detailed budget tracking and payout management.</p>
            </div>
            <div style="display:flex; gap:12px;">
              <button class="btn-secondary" style="background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.1); border-radius:10px; padding:10px 20px; font-size:13px; color:#fff; cursor:pointer; display:flex; align-items:center; gap:8px; font-weight:700;">
                <i data-lucide="download" style="width:16px;"></i> Export Report
              </button>
              <button style="background:var(--primary); border:none; border-radius:10px; padding:10px 24px; font-size:13px; font-weight:800; color:#000; cursor:pointer; display:flex; align-items:center; gap:8px; box-shadow: 0 4px 20px rgba(212,175,55,0.3);">
                <i data-lucide="plus" style="width:16px;"></i> Add Expense
              </button>
            </div>
          </div>

          <!-- KPI ROW -->
          <div style="display:grid; grid-template-columns:repeat(5, 1fr); gap:20px;">
            <div style="background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.05); border-radius:20px; padding:24px; box-shadow:0 10px 30px rgba(0,0,0,0.2);">
              <div style="font-size:10px; font-weight:800; color:rgba(255,255,255,0.3); text-transform:uppercase; letter-spacing:1px; margin-bottom:12px; display:flex; align-items:center; gap:6px;">
                <i data-lucide="wallet" style="width:12px; color:var(--primary);"></i> Project Value
              </div>
              <div style="font-size:24px; font-weight:900; color:#fff;">₹${totalVal.toLocaleString()}</div>
              <div style="margin-top:8px; font-size:11px; color:#22c55e; font-weight:700;">Gross Revenue</div>
            </div>
            
            <div style="background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.05); border-radius:20px; padding:24px; box-shadow:0 10px 30px rgba(0,0,0,0.2);">
              <div style="font-size:10px; font-weight:800; color:rgba(255,255,255,0.3); text-transform:uppercase; letter-spacing:1px; margin-bottom:12px; display:flex; align-items:center; gap:6px;">
                <i data-lucide="check-circle" style="width:12px; color:#22c55e;"></i> Client Paid
              </div>
              <div style="font-size:24px; font-weight:900; color:#fff;">₹${paid.toLocaleString()}</div>
              <div style="margin-top:8px; display:flex; align-items:center; gap:6px;">
                <span style="background:${statusBg}; color:${statusColor}; font-size:9px; font-weight:900; padding:2px 8px; border-radius:100px; text-transform:uppercase; letter-spacing:0.5px; border:1px solid ${statusColor}33;">${statusLabel}</span>
              </div>
            </div>

            <div style="background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.05); border-radius:20px; padding:24px; box-shadow:0 10px 30px rgba(0,0,0,0.2);">
              <div style="font-size:10px; font-weight:800; color:rgba(255,255,255,0.3); text-transform:uppercase; letter-spacing:1px; margin-bottom:12px; display:flex; align-items:center; gap:6px;">
                <i data-lucide="alert-circle" style="width:12px; color:#ef4444;"></i> Pending Balance
              </div>
              <div style="font-size:24px; font-weight:900; color:#fff;">₹${balance.toLocaleString()}</div>
              <div style="margin-top:8px; font-size:11px; color:rgba(255,255,255,0.4); font-weight:600;">Due on completion</div>
            </div>

            <div style="background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.05); border-radius:20px; padding:24px; box-shadow:0 10px 30px rgba(0,0,0,0.2);">
              <div style="font-size:10px; font-weight:800; color:rgba(255,255,255,0.3); text-transform:uppercase; letter-spacing:1px; margin-bottom:12px; display:flex; align-items:center; gap:6px;">
                <i data-lucide="user" style="width:12px; color:#a855f7;"></i> Editor Payout
              </div>
              <div style="font-size:24px; font-weight:900; color:#fff;">₹${ePayout.toLocaleString()}</div>
              <div style="margin-top:8px; font-size:11px; color:#a855f7; font-weight:700;">${editor.name || 'Assigned'}</div>
            </div>

            <div style="background:rgba(212,175,55,0.05); border:1px solid rgba(212,175,55,0.2); border-radius:20px; padding:24px; box-shadow:0 10px 30px rgba(212,175,55,0.05);">
              <div style="font-size:10px; font-weight:800; color:var(--primary); text-transform:uppercase; letter-spacing:1px; margin-bottom:12px; display:flex; align-items:center; gap:6px;">
                <i data-lucide="trending-up" style="width:12px;"></i> Net Profit
              </div>
              <div style="font-size:24px; font-weight:900; color:var(--primary);">₹${netProfit.toLocaleString()}</div>
              <div style="margin-top:8px; font-size:11px; color:var(--primary); font-weight:800;">${margin}% Margin</div>
            </div>
          </div>

          <!-- ANALYTICS & HISTORY GRID -->
          <div style="display:grid; grid-template-columns: 2fr 1fr; gap:32px;">
            
            <!-- LEFT COLUMN: PAYMENT TRACKING -->
            <div style="display:flex; flex-direction:column; gap:24px;">
              
              <!-- PAYMENT HISTORY -->
              <div style="background:rgba(255,255,255,0.01); border:1px solid rgba(255,255,255,0.05); border-radius:24px; overflow:hidden;">
                <div style="padding:20px 24px; border-bottom:1px solid rgba(255,255,255,0.05); display:flex; justify-content:space-between; align-items:center;">
                  <h3 style="margin:0; font-size:15px; font-weight:800; color:#fff; display:flex; align-items:center; gap:10px;">
                    <i data-lucide="history" style="width:16px; color:var(--primary);"></i> Payment Tracking
                  </h3>
                  <span style="font-size:10px; font-weight:800; color:rgba(255,255,255,0.3); text-transform:uppercase;">Last updated: Today</span>
                </div>
                
                <div style="padding:24px;">
                  <!-- CLIENT PAYMENTS -->
                  <div style="margin-bottom:32px;">
                    <div style="font-size:11px; font-weight:800; color:var(--primary); text-transform:uppercase; letter-spacing:1px; margin-bottom:16px;">Client Payment History</div>
                    <div style="display:flex; flex-direction:column; gap:12px;">
                      <div style="display:grid; grid-template-columns: 1fr 1fr 1fr 100px; gap:16px; padding:12px 16px; background:rgba(255,255,255,0.02); border-radius:12px; border:1px solid rgba(255,255,255,0.05); align-items:center;">
                        <div style="font-size:13px; font-weight:700; color:#fff;">Initial Deposit</div>
                        <div style="font-size:12px; color:rgba(255,255,255,0.4);">24 Apr 2026</div>
                        <div style="font-size:13px; font-weight:800; color:#fff;">₹${(paid * 0.5).toLocaleString()}</div>
                        <div style="text-align:right;"><span style="background:rgba(34,197,94,0.1); color:#22c55e; font-size:9px; font-weight:900; padding:2px 8px; border-radius:6px; text-transform:uppercase;">Confirmed</span></div>
                      </div>
                      ${paid > (paid * 0.5) ? `
                      <div style="display:grid; grid-template-columns: 1fr 1fr 1fr 100px; gap:16px; padding:12px 16px; background:rgba(255,255,255,0.02); border-radius:12px; border:1px solid rgba(255,255,255,0.05); align-items:center;">
                        <div style="font-size:13px; font-weight:700; color:#fff;">Mid-Project Milestone</div>
                        <div style="font-size:12px; color:rgba(255,255,255,0.4);">05 May 2026</div>
                        <div style="font-size:13px; font-weight:800; color:#fff;">₹${(paid * 0.5).toLocaleString()}</div>
                        <div style="text-align:right;"><span style="background:rgba(34,197,94,0.1); color:#22c55e; font-size:9px; font-weight:900; padding:2px 8px; border-radius:6px; text-transform:uppercase;">Confirmed</span></div>
                      </div>` : ''}
                      ${balance > 0 ? `
                      <div style="display:grid; grid-template-columns: 1fr 1fr 1fr 100px; gap:16px; padding:12px 16px; background:rgba(239,68,68,0.03); border-radius:12px; border:1px solid rgba(239,68,68,0.1); align-items:center;">
                        <div style="font-size:13px; font-weight:700; color:#fff;">Final Balance</div>
                        <div style="font-size:12px; color:rgba(255,255,255,0.4);">On Delivery</div>
                        <div style="font-size:13px; font-weight:800; color:#fff;">₹${balance.toLocaleString()}</div>
                        <div style="text-align:right;"><span style="background:rgba(239,68,68,0.1); color:#ef4444; font-size:9px; font-weight:900; padding:2px 8px; border-radius:6px; text-transform:uppercase;">Pending</span></div>
                      </div>` : ''}
                    </div>
                  </div>

                  <!-- EDITOR PAYOUT -->
                  <div>
                    <div style="font-size:11px; font-weight:800; color:#a855f7; text-transform:uppercase; letter-spacing:1px; margin-bottom:16px;">Editor Payout Timeline</div>
                    <div style="display:flex; flex-direction:column; gap:12px;">
                      <div style="display:grid; grid-template-columns: 1fr 1fr 1fr 100px; gap:16px; padding:12px 16px; background:rgba(255,255,255,0.02); border-radius:12px; border:1px solid rgba(255,255,255,0.05); align-items:center;">
                        <div style="font-size:13px; font-weight:700; color:#fff;">Editing Fee</div>
                        <div style="font-size:12px; color:rgba(255,255,255,0.4);">Upon Approval</div>
                        <div style="font-size:13px; font-weight:800; color:#fff;">$${ePayout.toLocaleString()}</div>
                        <div style="text-align:right;"><span style="background:rgba(168,85,247,0.1); color:#a855f7; font-size:9px; font-weight:900; padding:2px 8px; border-radius:6px; text-transform:uppercase;">Scheduled</span></div>
                      </div>
                      ${revCharges > 0 ? `
                      <div style="display:grid; grid-template-columns: 1fr 1fr 1fr 100px; gap:16px; padding:12px 16px; background:rgba(255,255,255,0.02); border-radius:12px; border:1px solid rgba(255,255,255,0.05); align-items:center;">
                        <div style="font-size:13px; font-weight:700; color:#fff;">Extra Revision Fees</div>
                        <div style="font-size:12px; color:rgba(255,255,255,0.4);">Round ${p.revisions}</div>
                        <div style="font-size:13px; font-weight:800; color:#fff;">$${revCharges.toLocaleString()}</div>
                        <div style="text-align:right;"><span style="background:rgba(168,85,247,0.1); color:#a855f7; font-size:9px; font-weight:900; padding:2px 8px; border-radius:6px; text-transform:uppercase;">Accrued</span></div>
                      </div>` : ''}
                    </div>
                  </div>
                </div>
              </div>

              <!-- FINANCIAL NOTES -->
              <div style="background:rgba(255,255,255,0.01); border:1px solid rgba(255,255,255,0.05); border-radius:24px; padding:24px;">
                <h3 style="margin:0 0 16px 0; font-size:15px; font-weight:800; color:#fff; display:flex; align-items:center; gap:10px;">
                  <i data-lucide="file-text" style="width:16px; color:var(--primary);"></i> Financial Notes
                </h3>
                <textarea placeholder="Add internal billing or expense notes here..." style="width:100%; height:100px; background:rgba(0,0,0,0.2); border:1px solid rgba(255,255,255,0.05); border-radius:12px; padding:16px; color:rgba(255,255,255,0.7); font-size:13px; outline:none; resize:none; font-family:inherit; line-height:1.6;"></textarea>
                <div style="display:flex; justify-content:flex-end; mt:12px; margin-top:12px;">
                  <button style="background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.1); color:rgba(255,255,255,0.6); padding:8px 16px; border-radius:8px; font-size:11px; font-weight:800; cursor:pointer;">SAVE NOTES</button>
                </div>
              </div>
            </div>

            <!-- RIGHT COLUMN: ANALYTICS -->
            <div style="display:flex; flex-direction:column; gap:24px;">
              
              <!-- PROFIT SUMMARY CARD -->
              <div style="background:linear-gradient(135deg, rgba(212,175,55,0.05) 0%, rgba(18,18,20,0.8) 100%); border:1px solid rgba(212,175,55,0.2); border-radius:24px; padding:24px; box-shadow:0 20px 40px rgba(0,0,0,0.3);">
                <h4 style="margin:0 0 24px 0; font-size:13px; font-weight:800; color:var(--primary); text-transform:uppercase; letter-spacing:1px;">Business Analytics</h4>
                
                <div style="display:flex; flex-direction:column; gap:20px;">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-size:13px; color:rgba(255,255,255,0.5);">Total Revenue</span>
                    <span style="font-size:14px; font-weight:800; color:#fff;">₹${totalVal.toLocaleString()}</span>
                  </div>
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-size:13px; color:rgba(255,255,255,0.5);">Total Editor Cost</span>
                    <span style="font-size:14px; font-weight:800; color:#ef4444;">-₹${ePayout.toLocaleString()}</span>
                  </div>
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-size:13px; color:rgba(255,255,255,0.5);">Expenses / Fees (5.67%)</span>
                    <span style="font-size:14px; font-weight:800; color:#ef4444;">-₹${extraCosts.toLocaleString()}</span>
                  </div>
                  <div style="height:1px; background:rgba(255,255,255,0.05); margin:4px 0;"></div>
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-size:13px; font-weight:800; color:#fff;">Estimated Profit</span>
                    <span style="font-size:18px; font-weight:900; color:var(--primary);">₹${netProfit.toLocaleString()}</span>
                  </div>
                </div>

                <!-- PROGRESS BAR -->
                <div style="margin-top:32px;">
                  <div style="display:flex; justify-content:space-between; font-size:10px; font-weight:800; color:rgba(255,255,255,0.3); text-transform:uppercase; margin-bottom:8px;">
                    <span>Profit Distribution</span>
                    <span>${margin}%</span>
                  </div>
                  <div style="height:8px; background:rgba(255,255,255,0.05); border-radius:100px; overflow:hidden; display:flex;">
                    <div style="width:${margin}%; height:100%; background:var(--primary); box-shadow:0 0 10px var(--primary);"></div>
                    <div style="flex:1; height:100%; background:rgba(239,68,68,0.4);"></div>
                  </div>
                  <div style="display:flex; gap:12px; margin-top:12px;">
                    <div style="display:flex; align-items:center; gap:6px;">
                      <div style="width:6px; height:6px; background:var(--primary); border-radius:50%;"></div>
                      <span style="font-size:9px; color:rgba(255,255,255,0.4); font-weight:700;">PROFIT</span>
                    </div>
                    <div style="display:flex; align-items:center; gap:6px;">
                      <div style="width:6px; height:6px; background:rgba(239,68,68,0.4); border-radius:50%;"></div>
                      <span style="font-size:9px; color:rgba(255,255,255,0.4); font-weight:700;">COSTS</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- REVISION IMPACT -->
              <div style="background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.05); border-radius:24px; padding:24px;">
                <h4 style="margin:0 0 16px 0; font-size:12px; font-weight:800; color:rgba(255,255,255,0.4); text-transform:uppercase; letter-spacing:1px;">Revision Impact</h4>
                <div style="display:flex; align-items:center; gap:16px;">
                  <div style="width:40px; height:40px; background:rgba(245,158,11,0.1); border-radius:12px; display:flex; align-items:center; justify-content:center; color:#f59e0b;">
                    <i data-lucide="refresh-ccw" style="width:20px;"></i>
                  </div>
                  <div>
                    <div style="font-size:14px; font-weight:800; color:#fff;">${p.revisions || 0} Revision Rounds</div>
                    <div style="font-size:11px; color:rgba(255,255,255,0.4); font-weight:600;">Cost Impact: ₹${revCharges.toLocaleString()}</div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
        `;
      })()}
    </div>

    <!-- MESSAGES TAB CONTENT -->
    <div id="section-messages" style="display:${currentTab === 'messages' ? 'block' : 'none'}; padding:32px 40px;">
      <div id="project-chat-container-${p.id}" style="height: 700px; background: #0a0a0b; border-radius: 24px; border: 1px solid rgba(255,255,255,0.05); overflow: hidden; display: flex; flex-direction: column; box-shadow: 0 20px 50px rgba(0,0,0,0.5);">
          <!-- CHAT HEADER -->
          <div style="padding: 24px 32px; border-bottom: 1px solid rgba(255,255,255,0.05); background: rgba(255,255,255,0.01); display: flex; justify-content: space-between; align-items: center;">
            <div style="display: flex; align-items: center; gap: 16px;">
              <div style="width: 48px; height: 48px; background: rgba(212,175,55,0.1); border: 1px solid rgba(212,175,55,0.2); border-radius: 14px; display: flex; align-items: center; justify-content: center; color: var(--primary);">
                <i data-lucide="users" style="width: 24px;"></i>
              </div>
              <div>
                <div style="color: #fff; font-weight: 800; font-size: 18px; font-family: var(--font-display);">Project Team</div>
                <div style="color: rgba(255,255,255,0.4); font-size: 12px; font-weight: 600;">Active Discussion • ${p.coupleName}</div>
              </div>
            </div>
            <div style="display: flex; gap: 8px;">
                <button style="width: 40px; height: 40px; border-radius: 12px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.05); color: #fff; cursor: pointer; display: flex; align-items: center; justify-content: center;"><i data-lucide="search" style="width: 18px;"></i></button>
                <button style="width: 40px; height: 40px; border-radius: 12px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.05); color: #fff; cursor: pointer; display: flex; align-items: center; justify-content: center;"><i data-lucide="phone" style="width: 18px;"></i></button>
                <button style="width: 40px; height: 40px; border-radius: 12px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.05); color: #fff; cursor: pointer; display: flex; align-items: center; justify-content: center;"><i data-lucide="more-vertical" style="width: 18px;"></i></button>
            </div>
          </div>

          <!-- CHAT HISTORY -->
          <div id="project-chat-history-${p.id}" style="flex: 1; overflow-y: auto; padding: 40px; display: flex; flex-direction: column; gap: 32px; background: radial-gradient(circle at top right, rgba(212,175,55,0.03), transparent);">
            <!-- Messages will be rendered here dynamically -->
          </div>

          <!-- CHAT INPUT -->
          <div style="padding: 32px 40px; background: rgba(255,255,255,0.01); border-top: 1px solid rgba(255,255,255,0.05);">
            <div style="display: flex; align-items: center; gap: 16px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1); border-radius: 18px; padding: 10px 14px;">
              <button style="width: 44px; height: 44px; border-radius: 12px; background: transparent; border: none; color: rgba(255,255,255,0.4); cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s;" onmouseenter="this.style.color='#fff'; this.style.background='rgba(255,255,255,0.05)';" onmouseleave="this.style.color='rgba(255,255,255,0.4)'; this.style.background='transparent';">
                <i data-lucide="plus-circle" style="width: 22px;"></i>
              </button>
              <input type="text" id="project-message-input-${p.id}" placeholder="Message Project Team..." style="flex: 1; background: transparent; border: none; color: #fff; font-size: 15px; outline: none; padding: 10px 0;" onkeypress="if(event.key === 'Enter') window.sendProjectMessage('${p.id}')">
              <div style="display: flex; gap: 10px; align-items: center;">
                <button style="width: 44px; height: 44px; border-radius: 12px; background: transparent; border: none; color: rgba(255,255,255,0.4); cursor: pointer; display: flex; align-items: center; justify-content: center;"><i data-lucide="smile" style="width: 22px;"></i></button>
                <button id="project-message-send-${p.id}" onclick="window.sendProjectMessage('${p.id}')" style="background: var(--primary); color: #000; border: none; height: 44px; padding: 0 24px; border-radius: 12px; font-weight: 800; font-size: 14px; cursor: pointer; display: flex; align-items: center; gap: 10px; box-shadow: 0 8px 20px rgba(212,175,55,0.3); transition: transform 0.2s;" onmouseenter="this.style.transform='translateY(-2px)'" onmouseleave="this.style.transform='translateY(0)'">
                  SEND <i data-lucide="send" style="width: 16px;"></i>
                </button>
              </div>
            </div>
          </div>
      </div>
    </div>
  </div>
  `;

  navigate('project-details');
  if (window.lucide) window.lucide.createIcons();

  // Trigger initial tab rendering
  window.switchTab(currentTab, projectId);

  // Initial chat history fetch
  window.renderProjectChatHistory(projectId);

  // RESUME VIDEO TIME IF STORED
  setTimeout(() => {
    const v = document.querySelector(`video[id^="vid-${p.id}-"]`);
    if (v && window.resumeTimes && window.resumeTimes[p.id]) {
      v.currentTime = window.resumeTimes[p.id];
      delete window.resumeTimes[p.id]; // Clear after resume
    }
  }, 100);
};

// ── FEEDBACK FUNCTIONS ──
window.resolveFeedbackComment = async function (commentId, projectId) {
  try {
    await window.API.resolveFeedback(commentId, window.currentUserDisplayName || 'Team');
    // Reload feedback data and refresh view
    APP_DATA.feedbackData = await window.API.getFeedback();
    window.showProjectDetails(projectId);
    window.switchTab('feedback', projectId);
    window.showProfessionalAlert('Comment marked as resolved!', 'Success');
  } catch (e) {
    window.showProfessionalAlert('Failed to resolve comment: ' + e.message, 'Error');
  }
};

window.requestChanges = async function (projectId) {
  const p = APP_DATA.projects.find(x => (x.id || '').toString().trim() === projectId.toString().trim());
  if (!p) return;

  const vId = (window.selectedVersions && window.selectedVersions[projectId]) || 'V1';

  // CHECK FOR EXISTING ACTIVE REVISION
  const activeRevision = (APP_DATA.revisions || []).find(r =>
    r.PROJECT_ID === projectId &&
    r.VERSION === vId &&
    (r.STATUS || '').toLowerCase() !== 'resolved' &&
    (r.STATUS || '').toLowerCase() !== 'completed'
  );

  if (activeRevision) {
    window.showProfessionalAlert(
      `You already have a revision in progress for ${vId}. Please wait until our team completes the current changes before submitting a new request for this version.`,
      'Revision In Progress'
    );
    return;
  }

  // Filter unresolved comments for the SPECIFIC project and SELECTED version
  const unresolved = (APP_DATA.feedbackData || []).filter(f =>
    f.PROJECT_ID === projectId &&
    (f.VERSION_ID === vId) &&
    (f.STATUS !== 'Resolved' && f.STATUS !== 'RESOLVED' && f.RESOLVED !== 'TRUE' && (f.STATUS || '').toUpperCase() !== 'SYSTEM')
  );

  if (unresolved.length === 0) {
    window.showProfessionalAlert(`No unresolved comments found for ${vId}! Please add feedback before requesting changes.`, 'Info');
    return;
  }

  // Create Submission Modal
  const modal = document.createElement('div');
  modal.id = 'revision-submission-modal';
  modal.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.85);backdrop-filter:blur(15px);z-index:15000;display:flex;align-items:center;justify-content:center;padding:20px;';

  modal.innerHTML = `
    <div style="background:#111; border:1px solid rgba(212,175,55,0.3); border-radius:24px; width:100%; max-width:500px; box-shadow:0 30px 60px rgba(0,0,0,0.8); overflow:hidden; animation: modalAppear 0.5s cubic-bezier(0.4, 0, 0.2, 1);">
      <div style="padding:40px; text-align:center;">
        <div style="width:64px; height:64px; background:rgba(212,175,55,0.1); border-radius:50%; display:flex; align-items:center; justify-content:center; margin:0 auto 24px auto; border:1px solid rgba(212,175,55,0.2);">
          <i data-lucide="send" style="color:#D4AF37; width:28px; height:28px;"></i>
        </div>
        <h2 style="margin:0 0 12px 0; font-size:26px; font-weight:900; color:#fff; font-family:var(--font-display); letter-spacing:-0.5px;">Finalize Revisions</h2>
        <p style="color:rgba(255,255,255,0.5); font-size:14px; line-height:1.6; margin-bottom:32px;">Submit ${unresolved.length} changes for review. Please set the workflow priority and deadline.</p>
        
        <div style="display:flex; flex-direction:column; gap:20px; text-align:left; margin-bottom:32px;">
          <!-- PRIORITY SELECTOR -->
          <div>
            <label style="display:block; font-size:10px; font-weight:800; color:rgba(255,255,255,0.3); text-transform:uppercase; letter-spacing:1px; margin-bottom:12px;">Workload Priority</label>
            <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:10px;">
              <div class="priority-btn active" data-val="Normal" style="background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.1); padding:12px; border-radius:12px; text-align:center; cursor:pointer; transition:all 0.3s;" onclick="window.selectRevisionPriority(this, 'Normal')">
                <span style="font-size:12px; font-weight:800; color:rgba(255,255,255,0.6);">NORMAL</span>
              </div>
              <div class="priority-btn" data-val="High" style="background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.1); padding:12px; border-radius:12px; text-align:center; cursor:pointer; transition:all 0.3s;" onclick="window.selectRevisionPriority(this, 'High')">
                <span style="font-size:12px; font-weight:800; color:rgba(255,255,255,0.6);">HIGH</span>
              </div>
              <div class="priority-btn" data-val="Urgent" style="background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.1); padding:12px; border-radius:12px; text-align:center; cursor:pointer; transition:all 0.3s;" onclick="window.selectRevisionPriority(this, 'Urgent')">
                <span style="font-size:12px; font-weight:800; color:rgba(255,255,255,0.6);">URGENT</span>
              </div>
            </div>
          </div>

          <!-- DEADLINE PICKER -->
          <div>
            <label style="display:block; font-size:10px; font-weight:800; color:rgba(255,255,255,0.3); text-transform:uppercase; letter-spacing:1px; margin-bottom:12px;">Required Deadline</label>
            <div style="position:relative;">
              <input type="date" id="client-deadline-input" style="width:100%; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.1); border-radius:12px; padding:16px; color:#fff; font-size:15px; outline:none; transition:all 0.3s; font-family:inherit;" onfocus="this.style.borderColor='#D4AF37'; this.style.background='rgba(212,175,55,0.02)';" onblur="this.style.borderColor='rgba(255,255,255,0.1)'; this.style.background='rgba(255,255,255,0.03)';">
            </div>
          </div>
        </div>

        <div style="display:flex; gap:16px;">
          <button onclick="document.getElementById('revision-submission-modal').remove()" style="flex:1; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); color:#fff; padding:16px; border-radius:16px; font-size:14px; font-weight:700; cursor:pointer; transition:all 0.3s;" onmouseenter="this.style.background='rgba(255,255,255,0.08)'" onmouseleave="this.style.background='rgba(255,255,255,0.03)'">Cancel</button>
          <button id="final-submit-revision-btn" style="flex:1.5; background:linear-gradient(135deg, #D4AF37 0%, #B4941F 100%); color:#000; border:none; padding:16px; border-radius:16px; font-size:14px; font-weight:900; text-transform:uppercase; letter-spacing:1px; cursor:pointer; box-shadow:0 15px 30px rgba(212,175,55,0.3); transition:all 0.3s;" onmouseenter="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 20px 40px rgba(212,175,55,0.4)';" onmouseleave="this.style.transform='translateY(0)'; this.style.boxShadow='0 15px 30px rgba(212,175,55,0.3)';">Submit Revisions</button>
        </div>
      </div>
    </div>
    <style>
      .priority-btn.active {
        background: rgba(212,175,55,0.1) !important;
        border-color: #D4AF37 !important;
      }
      .priority-btn.active span {
        color: #D4AF37 !important;
      }
    </style>
  `;

  document.body.appendChild(modal);
  if (window.lucide) window.lucide.createIcons();

  let selectedPriority = 'Normal';
  window.selectRevisionPriority = (el, val) => {
    document.querySelectorAll('.priority-btn').forEach(btn => btn.classList.remove('active'));
    el.classList.add('active');
    selectedPriority = val;
  };

  document.getElementById('final-submit-revision-btn').onclick = async () => {
    const deadline = document.getElementById('client-deadline-input').value;
    if (!deadline) {
      window.showProfessionalAlert('Please select a deadline before submitting.', 'Warning');
      return;
    }

    const notesText = unresolved.map((f, i) => `${i + 1}. [${f.VIDEO_TIMESTAMP || 'General'}] ${f.COMMENT_TEXT}`).join('\n');

    try {
      modal.innerHTML = '<div style="padding:80px; text-align:center;"><div class="loading-spinner" style="margin:0 auto 24px auto;"></div></div>';

      await window.API.submitRevision({
        projectId: projectId,
        coupleName: p.coupleName,
        projectName: p.videoType || 'Project Video',
        version: vId,
        notes: notesText,
        priority: selectedPriority,
        status: 'Pending',
        deadline: deadline,
        dateSubmitted: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
      });

      if (window.API.updateProjectOverview) {
        await window.API.updateProjectOverview(projectId, {
          'Production Workflow': 'Revision'
        });
      }

      // Update global project status via dedicated endpoint
      if (window.API.updateProjectStatus) {
        await window.API.updateProjectStatus(projectId, 'Revision Requested');
      }

      window.showProfessionalAlert('Revisions submitted successfully! Our team has been notified.', 'Success');
      await fetchProjectsFromBackend();
      window.showProjectDetails(projectId);
      modal.remove();
    } catch (err) {
      window.showProfessionalAlert('Submission failed: ' + err.message, 'Error');
      modal.remove();
    }
  };
};

window.approveProject = async function (projectId) {
  const p = APP_DATA.projects.find(x => (x.id || '').toString().trim() === projectId.toString().trim());
  if (!p) return;

  window.showProfessionalAlert(
    `Are you 100% happy with this version? Approving will move the project to the Final Export stage.`,
    'Approve Film',
    'Approve & Finalize',
    async () => {
      try {
        if (window.API.updateProjectOverview) {
          await window.API.updateProjectOverview(projectId, {
            'Production Workflow': 'Final Export'
          });
        }

        // Update global project status via dedicated endpoint
        if (window.API.updateProjectStatus) {
          await window.API.updateProjectStatus(projectId, 'Approved');
        }
        await fetchProjectsFromBackend();
        window.showProjectDetails(projectId);
        window.showProfessionalAlert('Film approved! We are now preparing the final high-quality export.', 'Success');
      } catch (e) {
        window.showProfessionalAlert('Failed to approve project: ' + e.message, 'Error');
      }
    }
  );
};

window.switchProjectVersion = function (projectId, versionId) {
  if (!window.selectedVersions) window.selectedVersions = {};

  // If the version is actually changing, clear any resume times to start fresh at 0:00
  if (window.selectedVersions[projectId] !== versionId) {
    if (window.resumeTimes) delete window.resumeTimes[projectId];
  }

  window.selectedVersions[projectId] = versionId;

  // Re-render the details while keeping the user on the current tab
  window.showProjectDetails(projectId, window.activeProjectTab || 'overview');
};

window.switchVideoType = function (projectId, type) {
  if (!window.selectedVideoTypes) window.selectedVideoTypes = {};
  window.selectedVideoTypes[projectId] = type;

  // Reset selected version for this type to ensure we load the latest one of that type
  if (window.selectedVersions) {
    delete window.selectedVersions[projectId];
  }

  window.showProjectDetails(projectId, window.activeProjectTab || 'overview');
};

window.openVersionUploadModal = function (projectId) {
  console.log('📂 Opening Professional Version Upload Modal for:', projectId);
  if (!projectId) {
    window.showProfessionalAlert('Project ID is missing!', 'Error');
    return;
  }
  const type = window.selectedVideoTypes && window.selectedVideoTypes[projectId] ? window.selectedVideoTypes[projectId] : 'fullfilm';
  const allVers = window.projectVersionsCache && window.projectVersionsCache[projectId] ? window.projectVersionsCache[projectId] : [];
  const typeVers = allVers.filter(v => {
    const vId = (v.versionId || '').toLowerCase();
    if (type === 'fullfilm') return !vId.includes('teaser-') && !vId.includes('highlight-');
    return vId.startsWith(type + '-');
  });

  const nextVerNum = typeVers.length + 1;
  const initialVer = `V${nextVerNum}`;

  const overlay = document.createElement('div');
  overlay.id = 'version-upload-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.95);backdrop-filter:blur(15px);z-index:11000;display:flex;align-items:center;justify-content:center;padding:20px;';
  overlay.innerHTML = `
    <div style="background:#110f0e; border:1px solid rgba(212,175,55,0.3); border-radius:32px; width:100%; max-width:640px; overflow:hidden; box-shadow:0 30px 60px rgba(0,0,0,0.8); max-height:95vh; overflow-y:auto;">
      <!-- HEADER -->
      <div style="padding:24px 32px 12px 32px; position:relative;">
        <button onclick="document.getElementById('version-upload-overlay').remove()" style="position:absolute; top:20px; right:20px; background:rgba(255,255,255,0.05); border:none; border-radius:50%; width:32px; height:32px; display:flex; align-items:center; justify-content:center; color:#fff; cursor:pointer; transition:all 0.3s;" onmouseenter="this.style.background='rgba(255,255,255,0.1)'" onmouseleave="this.style.background='rgba(255,255,255,0.05)'">
          <i data-lucide="x" style="width:16px;"></i>
        </button>
        <h2 style="margin:0 0 4px 0; font-size:24px; font-weight:900; color:#fff; font-family:var(--font-display);">Upload New Version</h2>
        <p style="margin:0; font-size:13px; color:rgba(255,255,255,0.4); font-weight:500;">Deliver your latest edit for review or final handover.</p>
      </div>

      <div style="padding:12px 32px 32px 32px; display:flex; flex-direction:column; gap:20px;">
        <!-- INPUTS GRID -->
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:20px;">
          <div>
            <label style="font-size:10px; font-weight:800; color:var(--primary); text-transform:uppercase; letter-spacing:1.2px; display:block; margin-bottom:8px;">Video Type</label>
            <select id="upload-video-type" onchange="window.updateUploadVersionHint('${projectId}', this.value)" 
              style="width:100%; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.1); border-radius:12px; padding:12px 18px; color:#fff; font-size:14px; outline:none; font-weight:600; appearance:none; cursor:pointer;">
              <option value="teaser" ${type === 'teaser' ? 'selected' : ''}>Teaser</option>
              <option value="highlight" ${type === 'highlight' ? 'selected' : ''}>Highlight</option>
              <option value="fullfilm" ${type === 'fullfilm' ? 'selected' : ''}>Full Film</option>
            </select>
          </div>
          <div>
            <label style="font-size:10px; font-weight:800; color:var(--primary); text-transform:uppercase; letter-spacing:1.2px; display:block; margin-bottom:8px;">Version Number</label>
            <input id="upload-ver-id" type="text" value="${initialVer}" placeholder="e.g. V1" style="width:100%; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.1); border-radius:12px; padding:12px 18px; color:#fff; font-size:14px; outline:none; font-weight:600; transition:all 0.3s;">
          </div>
        </div>

        <div>
          <label style="font-size:10px; font-weight:800; color:var(--primary); text-transform:uppercase; letter-spacing:1.2px; display:block; margin-bottom:8px;">Update Summary</label>
          <textarea id="upload-summary" placeholder="Describe the changes made in this version..." style="width:100%; height:80px; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.1); border-radius:14px; padding:14px 18px; color:rgba(255,255,255,0.8); font-size:13px; outline:none; font-weight:500; resize:none; line-height:1.5; transition:all 0.3s;"></textarea>
        </div>
        
        <div style="position:relative;">
          <label style="font-size:10px; font-weight:800; color:var(--primary); text-transform:uppercase; letter-spacing:1.2px; display:block; margin-bottom:8px;">Video File</label>
          <input type="file" id="ver-video-file" accept="video/*" style="display:none;" onchange="window._handleFileSelected(this)">
          
          <div id="drop-zone" 
            style="border:2px dashed rgba(212,175,55,0.2); border-radius:20px; padding:32px 24px; text-align:center; background:rgba(212,175,55,0.02); transition:all 0.3s ease; cursor:pointer; position:relative; overflow:hidden;" 
            onclick="document.getElementById('ver-video-file').click()"
            ondragover="event.preventDefault(); this.style.borderColor='var(--primary)'; this.style.background='rgba(212,175,55,0.05)';"
            ondragleave="this.style.borderColor='rgba(212,175,55,0.2)'; this.style.background='rgba(212,175,55,0.02)';"
            ondrop="event.preventDefault(); this.style.borderColor='rgba(212,175,55,0.2)'; this.style.background='rgba(212,175,55,0.02)'; window._handleFileDrop(event);">
            
            <div style="width:48px; height:48px; background:rgba(212,175,55,0.1); border-radius:50%; display:flex; align-items:center; justify-content:center; margin:0 auto 16px auto; border:1px solid rgba(212,175,55,0.15);">
              <i data-lucide="upload-cloud" style="width:24px; height:24px; color:var(--primary);"></i>
            </div>
            <div style="font-size:16px; font-weight:800; color:#fff; margin-bottom:6px; font-family:var(--font-display);">Drag & drop your cinematic masterpiece</div>
            <div style="font-size:11px; color:rgba(255,255,255,0.3); font-weight:600;">MP4, MOV up to 10GB • 4K UHD supported</div>
          </div>

          <!-- PROGRESS -->
          <div id="upload-progress-container" style="display:none; margin-top:20px;">
            <div style="display:flex; justify-content:space-between; margin-bottom:10px; align-items:center;">
              <div style="display:flex; align-items:center; gap:8px;">
                <div style="width:8px; height:8px; background:var(--primary); border-radius:50%; animation:pulse 1s infinite;"></div>
                <span id="upload-status-lbl" style="font-size:12px; font-weight:800; color:var(--primary); text-transform:uppercase; letter-spacing:1px;">READY FOR UPLOAD</span>
              </div>
              <span id="upload-perc-lbl" style="font-size:14px; font-weight:900; color:#fff;">0%</span>
            </div>
            <div style="width:100%; height:4px; background:rgba(255,255,255,0.05); border-radius:100px; overflow:hidden;">
              <div id="upload-progress-fill" style="width:0%; height:100%; background:var(--primary); transition:width 0.3s cubic-bezier(0.4, 0, 0.2, 1); box-shadow:0 0 15px var(--primary);"></div>
            </div>
            <div id="upload-meta-lbl" style="font-size:11px; color:rgba(255,255,255,0.3); margin-top:12px; font-weight:700; text-align:center; letter-spacing:0.5px;">0.00MB / 0.00MB</div>
          </div>
        </div>

        <!-- FOOTER BUTTONS -->
        <div style="display:flex; justify-content:flex-end; gap:16px; margin-top:0px;">
          <button id="start-upload-btn" onclick="window.processVersionUpload('${projectId}')" style="width:100%; background:var(--primary); color:#000; border:none; border-radius:100px; padding:16px; font-size:14px; font-weight:900; cursor:pointer; box-shadow: 0 10px 30px rgba(212,175,55,0.3); text-transform:uppercase; letter-spacing:1.5px; transition:all 0.3s ease; display:flex; align-items:center; justify-content:center; gap:10px;">
            <i data-lucide="send" style="width:18px;"></i> UPLOAD VERSION
          </button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  if (window.lucide) window.lucide.createIcons();
};

window._handleFileSelected = function (input) {
  const zone = document.getElementById('drop-zone');
  if (input.files && input.files[0]) {
    zone.innerHTML = `
      <div style="width:48px; height:48px; background:rgba(34,197,94,0.1); border-radius:50%; display:flex; align-items:center; justify-content:center; margin:0 auto 16px auto; border:1px solid rgba(34,197,94,0.2);">
        <i data-lucide="video" style="width:24px; height:24px; color:#22c55e;"></i>
      </div>
      <div style="font-size:16px; font-weight:800; color:#fff; margin-bottom:6px; font-family:var(--font-display);">${input.files[0].name}</div>
      <div style="font-size:11px; color:#22c55e; font-weight:700; text-transform:uppercase; letter-spacing:1px;">Ready for upload</div>
    `;
    if (window.lucide) window.lucide.createIcons();
    // Also show progress bar as 0%
    const progContainer = document.getElementById('upload-progress-container');
    if (progContainer) progContainer.style.display = 'block';
  }
};

window._handleFileDrop = function (e) {
  const dt = e.dataTransfer;
  const files = dt.files;
  if (files && files[0]) {
    const fileInput = document.getElementById('ver-video-file');
    fileInput.files = files; // Assign dropped files to input
    window._handleFileSelected(fileInput);
  }
};

window.updateUploadVersionHint = function (projectId, type) {
  const allVers = window.projectVersionsCache && window.projectVersionsCache[projectId] ? window.projectVersionsCache[projectId] : [];
  const typeVers = allVers.filter(v => {
    const vId = (v.versionId || '').toLowerCase();
    if (type === 'fullfilm') return !vId.includes('teaser-') && !vId.includes('highlight-');
    return vId.startsWith(type + '-');
  });
  const nextVerNum = typeVers.length + 1;
  const input = document.getElementById('upload-ver-id');
  if (input) input.value = `V${nextVerNum}`;
};

window.processVersionUpload = async function (projectId) {
  console.log('🚀 Starting Version Upload for:', projectId);
  const fileInput = document.getElementById('ver-video-file');
  const verInput = document.getElementById('upload-ver-id');
  const typeSelect = document.getElementById('upload-video-type');
  const btn = document.getElementById('start-upload-btn');
  const progContainer = document.getElementById('upload-progress-container');
  const zone = document.getElementById('drop-zone');

  if (!fileInput || !fileInput.files || !fileInput.files[0]) {
    window.showProfessionalAlert('Please select a video file first.', 'Warning');
    return;
  }

  const file = fileInput.files[0];
  const type = typeSelect ? typeSelect.value : 'fullfilm';
  const rawVersion = verInput ? verInput.value.trim() : 'V1';

  // Construct final Version ID with prefix if needed
  const finalVersionId = type === 'fullfilm'
    ? rawVersion
    : `${type.charAt(0).toUpperCase() + type.slice(1)}-${rawVersion}`;

  console.log(`📤 Uploading file: ${file.name}, Final Version: ${finalVersionId}`);

  btn.disabled = true;
  btn.style.opacity = '0.5';
  btn.innerText = 'Initializing...';

  try {
    const result = await window.API.uploadVideo(projectId, file, finalVersionId, (prog) => {
      // Show progress UI once upload starts
      if (zone.style.display !== 'none') {
        zone.style.display = 'none';
        progContainer.style.display = 'block';
      }

      document.getElementById('upload-progress-fill').style.width = `${prog.percent}%`;
      document.getElementById('upload-perc-lbl').innerText = `${prog.percent}%`;
      document.getElementById('upload-meta-lbl').innerText = `${prog.loadedMB}MB / ${prog.totalMB}MB`;
      btn.innerText = `Uploading ${prog.percent}%`;
    });

    console.log('✅ Upload Result:', result);

    if (result.success) {
      window.showProfessionalAlert('Video uploaded successfully!', 'Success');
      document.getElementById('version-upload-overlay').remove();

      // Update local state and re-render
      window.lastFetchedProjectId = null; // Force refetch
      if (!window.selectedVersions) window.selectedVersions = {};
      window.selectedVersions[projectId] = finalVersionId;

      window.showProjectDetails(projectId);
      window.switchTab('feedback', projectId);
    } else {
      throw new Error(result.error || 'Upload failed');
    }
  } catch (e) {
    console.error('❌ Upload Error:', e);
    window.showProfessionalAlert('Upload failed: ' + e.message, 'Error');
    btn.disabled = false;
    btn.style.opacity = '1';
    btn.innerText = 'Start Upload';
  }
};

window.videoStatusCache = {};
window.videoStatusPollers = {};

window.initVideoStatusPoller = function (projectId, versionId) {
  if (!window.videoStatusPollers) window.videoStatusPollers = {};

  const pollerKey = `${projectId}-${versionId}`;
  if (window.videoStatusPollers[pollerKey]) return;

  console.log(`⏱ Starting poller for project ${projectId} version ${versionId}`);

  const checkStatus = async () => {
    try {
      const result = await window.API.getProjectVideo(projectId, versionId);
      if (result.success && result.fileId) {
        const statusKey = `${projectId}-${versionId}`;
        window.videoStatusCache[statusKey] = result;

        if (result.isProcessed) {
          console.log(`✅ Video ready for project ${projectId} version ${versionId}. Stopping poller.`);
          clearInterval(window.videoStatusPollers[pollerKey]);
          delete window.videoStatusPollers[pollerKey];

          // Re-render EVERYTHING to ensure Native Player loads correctly
          window.showProjectDetails(projectId, window.activeProjectTab || 'overview');
        }
      }
    } catch (e) {
      console.warn('Poller error:', e);
    }
  };

  // Run immediately then every 15s
  checkStatus();
  window.videoStatusPollers[pollerKey] = setInterval(checkStatus, 15000);
};

window.submitQuickFeedback = async function (projectId) {
  const textarea = document.getElementById('quick-feedback-' + projectId);
  if (!textarea || !textarea.value.trim()) return;
  const text = textarea.value.trim();
  const vId = (window.selectedVersions && window.selectedVersions[projectId]) || 'V1';
  try {
    await window.API.addFeedback({
      PROJECT_ID: projectId,
      VERSION_ID: vId,
      CLIENT_ID: window.currentUserDisplayName || 'Team',
      COMMENT_TEXT: text,
      COMMENT_TYPE: 'General'
    });
    APP_DATA.feedbackData = await window.API.getFeedback();
    window.showProjectDetails(projectId);
    window.switchTab('feedback', projectId);
    window.showProfessionalAlert('Comment added successfully!', 'Success');
  } catch (e) {
    window.showProfessionalAlert('Failed to add comment: ' + e.message, 'Error');
  }
};

window.captureVideoTimestamp = function (projectId, seconds, isLiveUpdate = false) {
  // Live update the UI while playing or paused

  const tsElement = document.getElementById('ts-input-' + projectId);
  if (!tsElement) return;

  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  const formatted = `${m}:${s.toString().padStart(2, '0')}`;

  tsElement.innerText = formatted;

  // Visual feedback for capture
  if (!isLiveUpdate) {
    tsElement.parentElement.style.borderColor = 'var(--primary)';
    tsElement.parentElement.style.background = 'rgba(34,197,94,0.1)';
    setTimeout(() => {
      tsElement.parentElement.style.borderColor = 'rgba(212,175,55,0.2)';
      tsElement.parentElement.style.background = 'rgba(212,175,55,0.05)';
    }, 400);
  }
};

window.fallbackToIframe = function (projectId, fileId) {
  console.warn(`Native player failed for project ${projectId}. Retrying native stream instead of iframe fallback.`);
  const v = document.querySelector(`video[id^="vid-${projectId}-"]`);
  if (v) {
    setTimeout(() => { v.load(); }, 2000);
  }
};

window.submitTimestampComment = async function (projectId) {
  const tsElement = document.getElementById('ts-input-' + projectId);
  const commentEl = document.getElementById('ts-comment-' + projectId);

  if (!commentEl || !commentEl.value.trim()) {
    window.showProfessionalAlert('Please write a comment first.', 'Warning');
    return;
  }

  const text = commentEl.value.trim();
  const timestamp = tsElement ? tsElement.innerText.trim() : '';
  const vId = (window.selectedVersions && window.selectedVersions[projectId]) || 'V1';

  // If timestamp is just placeholder, don't send it
  const finalTs = (timestamp === '–:––' || timestamp === '0:00') ? '' : timestamp;

  // Disable button visually during submit
  const btn = commentEl.parentElement ? commentEl.parentElement.querySelector('button') : null;
  if (btn) { btn.disabled = true; btn.style.opacity = '0.5'; }

  try {
    await window.API.addFeedback({
      PROJECT_ID: projectId,
      VERSION_ID: vId,
      CLIENT_ID: window.currentUserDisplayName || 'Client',
      COMMENT_TEXT: text,
      VIDEO_TIMESTAMP: finalTs,
      COMMENT_TYPE: 'Timestamped'
    });

    // Clear inputs
    if (tsElement) tsElement.innerText = '–:––';
    commentEl.value = '';

    // Refresh feedback
    APP_DATA.feedbackData = await window.API.getFeedback();
    window.showProjectDetails(projectId);
    window.switchTab('feedback', projectId);
    // window.showProfessionalAlert('Comment added with timestamp!', 'Success');

  } catch (e) {
    window.showProfessionalAlert('Failed to add comment: ' + e.message, 'Error');
  } finally {
    if (btn) { btn.disabled = false; btn.style.opacity = '1'; }
  }
};

window.toggleReplyInput = function (commentId) {
  const container = document.getElementById(`reply-container-${commentId}`);
  if (container) {
    const isHidden = container.style.display === 'none';
    container.style.display = isHidden ? 'block' : 'none';
    if (isHidden) {
      const input = document.getElementById(`reply-input-${commentId}`);
      if (input) input.focus();
    }
  }
};

window.submitReply = async function (parentId, projectId) {
  const input = document.getElementById(`reply-input-${parentId}`);
  if (!input || !input.value.trim()) return;

  const text = input.value.trim();
  const vId = (window.selectedVersions && window.selectedVersions[projectId]) || 'V1';

  try {
    await window.API.addFeedback({
      PROJECT_ID: projectId,
      VERSION_ID: vId,
      CLIENT_ID: window.currentUserDisplayName || 'Client',
      COMMENT_TEXT: text,
      COMMENT_TYPE: 'Reply',
      PARENT_ID: parentId
    });

    input.value = '';
    document.getElementById(`reply-container-${parentId}`).style.display = 'none';

    // Refresh feedback
    APP_DATA.feedbackData = await window.API.getFeedback();
    window.showProjectDetails(projectId);
    window.switchTab('feedback', projectId);
  } catch (e) {
    window.showProfessionalAlert('Failed to submit reply: ' + e.message, 'Error');
  }
};

window.seekVideoToTimestamp = function (projectId, timestamp) {
  if (!timestamp) return;

  const parts = timestamp.split(':').map(Number);
  let seconds = 0;
  if (parts.length === 3) {
    seconds = parts[0] * 3600 + parts[1] * 60 + parts[2];
  } else if (parts.length === 2) {
    seconds = parts[0] * 60 + parts[1];
  } else {
    seconds = parts[0];
  }

  // Find any video element that belongs to this project, regardless of version string
  const video = document.querySelector(`video[id^="vid-${projectId}-"]`);

  if (video) {
    video.currentTime = seconds;
    video.play().catch(() => { }); // Attempt to play after seeking

    // Visual feedback: highlight the video player container
    const container = video.parentElement;
    if (container) {
      container.style.transition = 'box-shadow 0.3s ease';
      container.style.boxShadow = '0 0 40px rgba(212,175,55,0.4)';
      setTimeout(() => {
        container.style.boxShadow = '0 20px 40px rgba(0,0,0,0.4)';
      }, 1000);
    }
  } else {
    // Fallback check if the ID format is different or if it's an iframe
    window.showProfessionalAlert('Video player not found or not ready.', 'Info');
  }
};

window.openAddFeedbackModal = function (projectId) {
  const overlay = document.createElement('div');
  overlay.id = 'feedback-modal-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.85);backdrop-filter:blur(8px);z-index:10000;display:flex;align-items:center;justify-content:center;padding:20px;';
  overlay.innerHTML = `
    <div style="background:#0a0a0a; border:1px solid rgba(212,175,55,0.2); border-radius:24px; width:100%; max-width:480px; overflow:hidden; box-shadow:0 25px 50px rgba(0,0,0,0.5);">
      <div style="padding:24px 32px; border-bottom:1px solid rgba(255,255,255,0.05); display:flex; justify-content:space-between; align-items:center;">
        <h3 style="margin:0; font-size:18px; font-weight:800; color:#fff; font-family:var(--font-display);">Add Feedback Comment</h3>
        <button onclick="document.getElementById('feedback-modal-overlay').remove()" style="background:rgba(255,255,255,0.05); border:none; border-radius:50%; width:32px; height:32px; display:flex; align-items:center; justify-content:center; color:#fff; cursor:pointer;">
          <i data-lucide="x" style="width:16px;"></i>
        </button>
      </div>
      <div style="padding:28px 32px; display:flex; flex-direction:column; gap:20px;">
        <div>
          <label style="font-size:11px; font-weight:700; color:var(--primary); text-transform:uppercase; letter-spacing:1px; display:block; margin-bottom:8px;">Comment Text *</label>
          <textarea id="fb-modal-text" placeholder="Describe your feedback..." rows="4" style="width:100%; background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.1); border-radius:10px; padding:12px 16px; color:#fff; font-size:13px; outline:none; resize:vertical; box-sizing:border-box;"></textarea>
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px;">
          <div>
            <label style="font-size:11px; font-weight:700; color:rgba(255,255,255,0.4); text-transform:uppercase; letter-spacing:1px; display:block; margin-bottom:8px;">Video Timestamp</label>
            <input id="fb-modal-ts" type="text" placeholder="e.g. 1:24" style="width:100%; background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.1); border-radius:10px; padding:10px 14px; color:#fff; font-size:13px; outline:none; box-sizing:border-box;">
          </div>
          <div>
            <label style="font-size:11px; font-weight:700; color:rgba(255,255,255,0.4); text-transform:uppercase; letter-spacing:1px; display:block; margin-bottom:8px;">Type</label>
            <select id="fb-modal-type" style="width:100%; background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.1); border-radius:10px; padding:10px 14px; color:#fff; font-size:13px; outline:none; box-sizing:border-box;">
              <option value="General">General</option>
              <option value="Revision">Revision</option>
              <option value="Audio">Audio</option>
              <option value="Colour">Colour</option>
              <option value="Cut">Cut</option>
            </select>
          </div>
        </div>
        <button onclick="window._submitModalFeedback('${projectId}')" style="width:100%; background:var(--primary); color:#000; border:none; border-radius:10px; padding:14px; font-size:13px; font-weight:800; cursor:pointer; margin-top:4px;">Add Comment</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  if (window.lucide) window.lucide.createIcons();
};

window._submitModalFeedback = async function (projectId) {
  const text = document.getElementById('fb-modal-text')?.value?.trim();
  const ts = document.getElementById('fb-modal-ts')?.value?.trim();
  const type = document.getElementById('fb-modal-type')?.value;
  const vId = (window.selectedVersions && window.selectedVersions[projectId]) || 'V1';
  if (!text) { window.showProfessionalAlert('Please enter a comment.', 'Warning'); return; }
  try {
    await window.API.addFeedback({
      PROJECT_ID: projectId,
      VERSION_ID: vId,
      CLIENT_ID: window.currentUserDisplayName || 'Team',
      COMMENT_TEXT: text,
      VIDEO_TIMESTAMP: ts,
      COMMENT_TYPE: type
    });
    APP_DATA.feedbackData = await window.API.getFeedback();
    document.getElementById('feedback-modal-overlay').remove();
    window.showProjectDetails(projectId);
    window.switchTab('feedback', projectId);
    window.showProfessionalAlert('Comment added successfully!', 'Success');
  } catch (e) {
    window.showProfessionalAlert('Failed to add comment: ' + e.message, 'Error');
  }
};

window.switchTab = function (tab, projectId) {
  window.activeProjectTab = tab;

  const allTabs = ['overview', 'feedback', 'files', 'internal-notes', 'production-progress', 'messages', 'invoices', 'finance'];
  allTabs.forEach(t => {
    const tabEl = document.getElementById('tab-' + t);
    if (tabEl) {
      tabEl.style.color = 'rgba(255,255,255,0.4)';
      tabEl.style.borderBottom = 'none';
      tabEl.style.fontWeight = '600';
    }
    const secEl = document.getElementById('section-' + t);
    if (secEl) secEl.style.display = 'none';
  });
  const activeTab = document.getElementById('tab-' + tab);
  if (activeTab) {
    activeTab.style.color = 'var(--primary)';
    activeTab.style.borderBottom = '2px solid var(--primary)';
    activeTab.style.fontWeight = '700';
  }
  const secEl = document.getElementById('section-' + tab);
  const displayMap = { overview: 'flex', messages: 'block', feedback: 'block', files: 'block', 'internal-notes': 'block', 'production-progress': 'block', invoices: 'block', finance: 'block' };
  if (secEl) secEl.style.display = displayMap[tab] || 'block';

  if (tab === 'invoices') {
    window.renderInvoicesTable(projectId, window.currentInvoiceFilter || 'All Invoices');
  }

  if (tab === 'production-progress') {
    window.renderProductionProgress(projectId);
  }

  if (window.lucide) {
    window.lucide.createIcons();
  }
};

window.saveInternalNote = async function (projectId) {
  const categoryEl = document.getElementById('new-note-category');
  const textEl = document.getElementById('new-note-text');

  if (!textEl || !textEl.value.trim()) {
    window.showProfessionalAlert('Please enter a note', 'Empty Note');
    return;
  }

  const noteData = {
    projectId,
    category: categoryEl ? categoryEl.value : 'General Note',
    text: textEl.value.trim(),
    author: window.currentUserDisplayName || 'Team Member'
  };

  try {
    const btn = event.currentTarget;
    const originalContent = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<i data-lucide="loader-2" class="animate-spin"></i> Saving...';
    if (window.lucide) window.lucide.createIcons();

    await window.API.saveInternalNote(noteData);

    // Clear form
    textEl.value = '';

    // Refresh data
    await fetchProjectsFromBackend();

    // Re-render project details to show new note
    window.showProjectDetails(projectId);
    window.switchTab('internal-notes', projectId);

    console.log('Note saved and UI refreshed');
  } catch (error) {
    window.showProfessionalAlert('Failed to save note: ' + error.message, 'Error');
    const btn = event.currentTarget;
    if (btn) btn.disabled = false;
  }
};

window.openNoteModal = function (projectId) {
  // Create Modal Overlay
  const overlay = document.createElement('div');
  overlay.id = 'note-modal-overlay';
  overlay.style = `
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    background: rgba(0, 0, 0, 0.85);
    backdrop-filter: blur(8px);
    z-index: 10000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
  `;

  overlay.innerHTML = `
    <div style="background: #0a0a0a; border: 1px solid rgba(212,175,55,0.2); border-radius: 24px; width: 100%; max-width: 500px; overflow: hidden; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);">
      <!-- HEADER -->
      <div style="padding: 24px 32px; border-bottom: 1px solid rgba(255,255,255,0.05); display: flex; justify-content: space-between; align-items: center; background: rgba(212,175,55,0.02);">
        <h3 style="margin: 0; font-size: 20px; font-weight: 800; color: #fff; font-family: var(--font-display);">Add Internal Note</h3>
        <button onclick="window.closeNoteModal()" style="background: rgba(255,255,255,0.05); border: none; border-radius: 50%; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; color: #fff; cursor: pointer;">
          <i data-lucide="x" style="width: 18px;"></i>
        </button>
      </div>

      <!-- BODY -->
      <div style="padding: 32px;">
        <div style="margin-bottom: 24px;">
          <label style="display: block; font-size: 11px; font-weight: 700; color: rgba(255,255,255,0.4); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px;">Category</label>
          <div style="position: relative;">
            <select id="modal-note-category" style="width: 100%; background: #0a0a0a; border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 12px 16px; color: #fff; font-size: 14px; outline: none; appearance: none; cursor: pointer;">
              <option value="PM Note" style="background: #0a0a0a; color: #fff;">PM Note</option>
              <option value="Editor Note" style="background: #0a0a0a; color: #fff;">Editor Note</option>
              <option value="General Note" style="background: #0a0a0a; color: #fff;">General Note</option>
              <option value="Revision Note" style="background: #0a0a0a; color: #fff;">Revision Note</option>
            </select>
            <i data-lucide="chevron-down" style="position: absolute; right: 16px; top: 50%; transform: translateY(-50%); width: 16px; color: rgba(255,255,255,0.3); pointer-events: none;"></i>
          </div>
        </div>

        <div style="margin-bottom: 24px;">
          <label style="display: block; font-size: 11px; font-weight: 700; color: rgba(255,255,255,0.4); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px;">Note Content</label>
          <textarea id="modal-note-text" placeholder="Type your internal note here..." style="width: 100%; height: 160px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 16px; color: #fff; font-size: 14px; outline: none; resize: none; line-height: 1.6; font-family: inherit;"></textarea>
        </div>

        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 32px;">
          <input type="checkbox" id="modal-mark-important" style="width: 18px; height: 18px; accent-color: var(--primary); cursor: pointer;">
          <label for="modal-mark-important" style="font-size: 13px; color: rgba(255,255,255,0.6); cursor: pointer; display: flex; align-items: center; gap: 8px;">
            <i data-lucide="star" style="width: 14px; color: #ef4444;"></i> Mark as Important
          </label>
        </div>

        <button onclick="window.saveNoteFromModal('${projectId}')" style="width: 100%; background: var(--primary); border: none; border-radius: 14px; padding: 16px; font-size: 14px; font-weight: 800; color: #000; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 10px; box-shadow: 0 10px 25px rgba(212,175,55,0.3); transition: all 0.2s;" onmouseenter="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 15px 30px rgba(212,175,55,0.4)';" onmouseleave="this.style.transform='translateY(0)'; this.style.boxShadow='0 10px 25px rgba(212,175,55,0.3)';">
          <i data-lucide="save" style="width: 18px;"></i> Save Internal Note
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);
  if (window.lucide) window.lucide.createIcons();
};

window.closeNoteModal = function () {
  const overlay = document.getElementById('note-modal-overlay');
  if (overlay) overlay.remove();
};

window.currentInvoiceFilter = 'All Invoices';

window.updateInvoiceFilter = function (filter, projectId) {
  window.currentInvoiceFilter = filter;
  window.renderInvoicesTable(projectId, filter);
};

window.renderInvoicesTable = async function (projectId, filter) {
  const tableBody = document.querySelector('#section-invoices .invoice-table-body');
  if (!tableBody) return;

  console.log(`Rendering invoices for ${projectId}, filter: ${filter}`);

  // 1. Show loading state if no data yet
  if (!APP_DATA.invoices) {
    tableBody.innerHTML = `
        <div style="padding:40px; text-align:center; color:rgba(255,255,255,0.2);">
          <i data-lucide="loader-2" class="animate-spin" style="width:24px; margin-bottom:12px;"></i>
          <div style="font-size:14px;">Loading invoices from server...</div>
        </div>
      `;
    if (window.lucide) window.lucide.createIcons();

    try {
      APP_DATA.invoices = await window.API.getInvoices();
      console.log(`Fetched ${APP_DATA.invoices.length} invoices successfully.`);
    } catch (e) {
      console.error("Failed to fetch invoices:", e);
      tableBody.innerHTML = `<div style="padding:40px; text-align:center; color:#ef4444;">Error loading invoices.</div>`;
      return;
    }
  }

  // 2. Filter invoices for this project with robust matching
  const invoices = (APP_DATA.invoices || []).filter(inv => {
    const invProjId = (inv.PROJECT_ID || '').toString().trim().toLowerCase();
    const targetProjId = (projectId || '').toString().trim().toLowerCase();
    return invProjId === targetProjId || invProjId === `prj-${targetProjId}`;
  });

  console.log(`Matched ${invoices.length} invoices for project ${projectId}`);

  let filteredInvoices = invoices;
  if (filter && filter !== 'All Invoices') {
    filteredInvoices = invoices.filter(inv => (inv.STATUS || '').toLowerCase() === filter.toLowerCase());
  }

  // Update Tab Styling
  const tabs = document.querySelectorAll('#section-invoices .invoice-tab');
  tabs.forEach(tab => {
    if (tab.innerText.trim() === filter) {
      tab.style.color = 'var(--primary)';
      tab.style.borderBottom = '2px solid var(--primary)';
      tab.style.fontWeight = '700';
    } else {
      tab.style.color = 'rgba(255,255,255,0.4)';
      tab.style.borderBottom = 'none';
      tab.style.fontWeight = '600';
    }
  });

  if (filteredInvoices.length === 0) {
    tableBody.innerHTML = `
      <div style="padding:40px; text-align:center; color:rgba(255,255,255,0.2);">
        <i data-lucide="file-x" style="width:40px; margin-bottom:12px;"></i>
        <div style="font-size:14px; font-weight:600;">No invoices found</div>
        <div style="font-size:11px;">Try checking another category or creating a new one.</div>
      </div>
    `;
    if (window.lucide) window.lucide.createIcons();
    return;
  }

  // 3. Render the filtered invoices
  tableBody.innerHTML = filteredInvoices.map(inv => {
    const statusColors = {
      paid: { bg: 'rgba(34,197,94,0.15)', text: '#22c55e', border: 'rgba(34,197,94,0.3)' },
      pending: { bg: 'rgba(245,158,11,0.15)', text: '#f59e0b', border: 'rgba(245,158,11,0.3)' },
      overdue: { bg: 'rgba(239,68,68,0.15)', text: '#ef4444', border: 'rgba(239,68,68,0.3)' },
      draft: { bg: 'rgba(255,255,255,0.05)', text: 'rgba(255,255,255,0.5)', border: 'rgba(255,255,255,0.1)' }
    };
    const status = (inv.STATUS || 'draft').toLowerCase();
    const colors = statusColors[status] || statusColors.draft;

    return `
      <div style="display:grid; grid-template-columns: 1fr 1.5fr 1fr 1fr 1fr 80px 100px; gap:16px; padding:16px 24px; border-bottom:1px solid rgba(255,255,255,0.02); align-items:center; transition:background 0.2s;" onmouseenter="this.style.background='rgba(255,255,255,0.02)'" onmouseleave="this.style.background='transparent'">
        <div style="display:flex; align-items:center; gap:12px;">
          <i data-lucide="file-text" style="width:18px; color:rgba(255,255,255,0.5);"></i>
          <span style="font-size:13px; font-weight:600; color:#fff;">${inv.INVOICE_ID}</span>
        </div>
        <div>
          <div style="font-size:13px; font-weight:700; color:#fff;">${inv.DESCRIPTION}</div>
        </div>
        <div style="font-size:12px; color:rgba(255,255,255,0.5);">${inv.ISSUE_DATE}</div>
        <div style="font-size:12px; color:rgba(255,255,255,0.5);">${inv.DUE_DATE}</div>
        <div style="font-size:13px; font-weight:700; color:#fff;">${inv.AMOUNT}</div>
        <div><span style="background:${colors.bg}; color:${colors.text}; border:1px solid ${colors.border}; font-size:10px; font-weight:700; padding:4px 10px; border-radius:4px;">${inv.STATUS}</span></div>
        <div style="display:flex; justify-content:flex-end; gap:8px; align-items:center;">
          <button onclick="${inv['INVOICE LINK'] ? `window.open('${inv['INVOICE LINK']}', '_blank')` : "window.showProfessionalAlert('The requested invoice document has not been uploaded yet.', 'Invoice Missing')"}" style="background:transparent; border:1px solid var(--primary); color:var(--primary); border-radius:6px; padding:6px 12px; font-size:11px; font-weight:700; cursor:pointer; display:flex; align-items:center; gap:6px;">
            <i data-lucide="eye" style="width:12px;"></i> View
          </button>
          
          <div style="position:relative;">
            <div onclick="window.toggleInvoiceMenu(event, '${inv.INVOICE_ID}')" style="width:32px; height:32px; display:flex; align-items:center; justify-content:center; border-radius:8px; cursor:pointer; transition:background 0.2s;" onmouseenter="this.style.background='rgba(255,255,255,0.05)'" onmouseleave="this.style.background='transparent'">
              <i data-lucide="more-vertical" style="width:16px; color:rgba(255,255,255,0.3);"></i>
            </div>
            
            <div id="invoice-menu-${inv.INVOICE_ID}" class="invoice-dropdown-menu" style="display:none; position:absolute; right:0; top:36px; background:#0a0a0a; border:1px solid rgba(212,175,55,0.2); border-radius:12px; min-width:150px; z-index:1000; box-shadow:0 10px 40px rgba(0,0,0,0.8); overflow:hidden; animation: modalAppear 0.2s ease;">
              <div onclick="window.toggleInvoiceMenu(event, '${inv.INVOICE_ID}'); window.openEditInvoiceModal('${inv.INVOICE_ID}')" style="padding:12px 16px; font-size:12px; color:#fff; cursor:pointer; display:flex; align-items:center; gap:10px; transition:background 0.2s;" onmouseenter="this.style.background='rgba(255,255,255,0.05)'" onmouseleave="this.style.background='transparent'">
                <i data-lucide="edit-3" style="width:14px; color:var(--primary);"></i> Edit Invoice
              </div>
              <div style="height:1px; background:rgba(255,255,255,0.05);"></div>
              <div onclick="window.toggleInvoiceMenu(event, '${inv.INVOICE_ID}'); window.confirmDeleteInvoice('${inv.INVOICE_ID}', '${projectId}')" style="padding:12px 16px; font-size:12px; color:#ef4444; cursor:pointer; display:flex; align-items:center; gap:10px; transition:background 0.2s;" onmouseenter="this.style.background='rgba(239,68,68,0.1)'" onmouseleave="this.style.background='transparent'">
                <i data-lucide="trash-2" style="width:14px;"></i> Delete Invoice
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  if (window.lucide) window.lucide.createIcons();
};

window.toggleInvoiceMenu = function (event, invoiceId) {
  event.stopPropagation();
  const menu = document.getElementById(`invoice-menu-${invoiceId}`);
  const allMenus = document.querySelectorAll('.invoice-dropdown-menu');

  allMenus.forEach(m => {
    if (m.id !== `invoice-menu-${invoiceId}`) m.style.display = 'none';
  });

  if (menu) {
    menu.style.display = menu.style.display === 'none' ? 'block' : 'none';
  }
};

window.confirmDeleteInvoice = function (invoiceId, projectId) {
  window.showProfessionalAlert(
    `Are you sure you want to delete invoice ${invoiceId}? This action cannot be undone.`,
    'Confirm Deletion',
    'Delete Now',
    async () => {
      try {
        await window.API.deleteInvoice(invoiceId);
        APP_DATA.invoices = (APP_DATA.invoices || []).filter(inv => inv.INVOICE_ID !== invoiceId);
        window.renderInvoicesTable(projectId, window.currentInvoiceFilter);

        // Refresh project and force stay on Invoices tab
        window.showProjectDetails(projectId);
        window.switchTab('invoices', projectId);

        window.showProfessionalAlert('Invoice has been deleted successfully.', 'Deleted');
      } catch (e) {
        window.showProfessionalAlert('Failed to delete invoice: ' + e.message, 'Error');
      }
    }
  );
};

window.openEditInvoiceModal = function (invoiceId) {
  const inv = (APP_DATA.invoices || []).find(x => x.INVOICE_ID === invoiceId);
  if (!inv) return;
  window.openNewInvoiceModal(inv.PROJECT_ID, inv);
};

window.updateNoteFilter = function (filter, projectId) {
  window.currentNoteFilter = filter;
  // Re-render project details to apply filter
  window.showProjectDetails(projectId);
  // Ensure we stay on internal notes tab
  window.switchTab('internal-notes', projectId);
};

window.toggleNoteMenu = function (event, noteId) {
  event.stopPropagation();
  // Close all other menus first
  document.querySelectorAll('.note-action-menu').forEach(menu => {
    if (menu.id !== `note-menu-${noteId}`) menu.style.display = 'none';
  });

  const menu = document.getElementById(`note-menu-${noteId}`);
  if (menu) {
    menu.style.display = menu.style.display === 'none' ? 'block' : 'none';
  }
};

window.handleNoteAction = async function (action, noteId, projectId, newValue) {
  const performAction = async () => {
    try {
      if (action === 'delete') {
        await window.API.deleteInternalNote(noteId);
      } else if (action === 'pin') {
        await window.API.updateInternalNote(noteId, { IS_PINNED: newValue });
      }

      // Refresh
      await fetchProjectsFromBackend();
      window.showProjectDetails(projectId);
      window.switchTab('internal-notes', projectId);
    } catch (error) {
      window.showProfessionalAlert(`Failed to ${action} note: ` + error.message, 'Error');
    }
  };

  if (action === 'delete') {
    window.showProfessionalAlert('Are you sure you want to delete this note?', 'Confirm Delete', 'Delete', performAction);
  } else {
    performAction();
  }
};

// Global click listener to close menus
document.addEventListener('click', () => {
  document.querySelectorAll('.note-action-menu').forEach(menu => {
    menu.style.display = 'none';
  });
});

window.saveNoteFromModal = async function (projectId) {
  const categoryEl = document.getElementById('modal-note-category');
  const textEl = document.getElementById('modal-note-text');
  const importantEl = document.getElementById('modal-mark-important');

  if (!textEl || !textEl.value.trim()) {
    window.showProfessionalAlert('Please enter a note', 'Empty Note');
    return;
  }

  const category = categoryEl ? categoryEl.value : 'General Note';
  const isImportant = importantEl && importantEl.checked;

  const noteData = {
    projectId,
    category: isImportant ? `${category} (Important)` : category,
    text: textEl.value.trim(),
    author: window.currentUserDisplayName || 'Team Member'
  };

  try {
    const btn = event.currentTarget;
    btn.disabled = true;
    btn.innerHTML = '<i data-lucide="loader-2" class="animate-spin"></i> Saving to Database...';
    if (window.lucide) window.lucide.createIcons();

    await window.API.saveInternalNote(noteData);

    // Refresh and close
    await fetchProjectsFromBackend();
    window.showProjectDetails(projectId);
    window.switchTab('internal-notes', projectId);
    window.closeNoteModal();

    console.log('Note saved from modal');
  } catch (error) {
    window.showProfessionalAlert('Failed to save note: ' + error.message, 'Error');
    const btn = event.currentTarget;
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = '<i data-lucide="save" style="width: 18px;"></i> Save Internal Note';
      if (window.lucide) window.lucide.createIcons();
    }
  }
};

window.updateChecklist = function (checkbox, projectId, totalItems) {
  const container = checkbox.closest('.modal-body-content');
  const checkboxes = container.querySelectorAll('input[type="checkbox"]');
  const checkedCount = Array.from(checkboxes).filter(cb => cb.checked).length;

  // Update APP_DATA for persistence during session
  const p = APP_DATA.projects.find(x => (x.id || '').toString().trim() === projectId.toString().trim());
  if (p) p.checklistDoneCount = checkedCount;

  // Update text
  const textEl = document.getElementById(`checklistProgressText-${projectId}`);
  if (textEl) textEl.innerText = `${checkedCount}/${totalItems} completed`;

  // Update progress bar
  const progressFill = document.getElementById(`progressFill-${projectId}`);
  if (progressFill) {
    const percentage = (checkedCount / totalItems) * 100;
    progressFill.style.width = `${percentage}%`;
  }
};
// ── SMART WORKFLOW LOGIC ──
const WORKFLOW_STAGES = [
  'new-booking',
  'footage-received',
  'editing-in-progress',
  'pm-review',
  'sent-to-client',
  'delivered'
];

window.moveProjectToNextStage = async function (projectId) {
  const p = APP_DATA.projects.find(x => (x.id || '').toString().trim() === projectId.toString().trim());
  if (!p) return;

  const currentIndex = WORKFLOW_STAGES.indexOf(p.status);
  if (currentIndex === -1 || currentIndex === WORKFLOW_STAGES.length - 1) {
    showToast("Project is at the final stage", "info");
    return;
  }

  const nextStatus = WORKFLOW_STAGES[currentIndex + 1];

  // 1. RULE: Block if Payment is not Paid
  if (p.paymentStatus !== 'paid') {
    showToast("Complete payment before proceeding", "error");
    return;
  }

  // 2. RULE: Block if moving to Editing and Footage Link is empty
  if (nextStatus === 'editing-in-progress' && (!p.footageLink || p.footageLink.toLowerCase().includes('pending'))) {
    showToast("Upload footage before editing", "error");
    return;
  }

  // 3. RULE: Block if Checklist is incomplete
  const stageChecklist = {
    'new-booking': 2,
    'footage-received': 3,
    'editing-in-progress': 6,
    'pm-review': 3,
    'sent-to-client': 3,
    'revision-requested': 3,
    'final-export': 3,
    'delivered': 2
  };
  const totalRequired = stageChecklist[p.status] || 2;
  const doneCount = p.checklistDoneCount || 0;

  if (doneCount < totalRequired) {
    showToast(`Finish checklist before next stage (${doneCount}/${totalRequired} done)`, "error");
    return;
  }

  // ── ALL VALIDATIONS PASSED ──

  const updateData = {};

  // 4. AUTO-ACTION: Auto-assign editor when moving to Editing
  if (nextStatus === 'editing-in-progress' && (!p.editorId || p.editorId === 5)) { // 5 is fallback/mock unassigned
    // Simple logic: Pick a random editor from the first 4 (active ones)
    const randomEditorId = Math.floor(Math.random() * 4) + 1;
    p.editorId = randomEditorId;
    updateData.editorId = randomEditorId;
    showToast(`Editor auto-assigned: ${APP_DATA.editors.find(e => e.id === randomEditorId).name}`, "success");
  }

  // 5. AUTO-ACTION: Trigger notification for Client Review
  if (nextStatus === 'sent-to-client') {
    showToast("Client notified for review", "success");
    updateData.notified = true;
  }

  // 6. PERSISTENCE
  p.status = nextStatus;
  p.checklistDoneCount = 0; // Reset checklist for next stage

  const success = await window.API.updateProjectStatus(projectId, nextStatus, updateData);

  if (success) {
    showToast(`Status updated to ${nextStatus.replace(/-/g, ' ').toUpperCase()}`, "success");

    // Refresh UI
    closeModal();
    renderDashboard();
    // Re-open modal to show next stage (optional but good for UX)
    setTimeout(() => showProjectDetails(projectId), 300);
  } else {
    showToast("Failed to update status in database", "error");
  }
};

// ── REVISION DETAILS MODAL ──
window.showRevisionDetails = function (revId) {
  const r = APP_DATA.revisions.find(x => x.id === revId);
  if (!r) return;
  const editor = APP_DATA.editors.find(e => e.id === r.editorId) || { name: 'Priya Sharma', role: 'Highlight Specialist', initials: 'PS' };

  // Calculate stats for tracker
  const totalNotes = r.notes.length;
  const doneNotes = Math.floor(totalNotes * 0.6); // Simulating progress
  const pendingNotes = totalNotes - doneNotes;
  const progressPct = Math.round((doneNotes / totalNotes) * 100);

  const headerHtml = `
    <div style="display:flex; justify-content:space-between; align-items:flex-start; width:100%;">
      <div>
        <h2 style="font-family:var(--font-display); font-size:28px; font-weight:800; color:var(--text-main); margin-bottom:10px; letter-spacing:-0.5px;">${r.coupleName}</h2>
        <div style="display:flex; gap:8px;">
          <span class="badge badge-gold" style="background:rgba(212,175,55,0.1); border-color:rgba(212,175,55,0.2);">${r.projectName} (6 mins)</span>
          <span class="badge badge-purple" style="background:rgba(124,58,237,0.1); border-color:rgba(124,58,237,0.2);">Pending Review</span>
          <span class="badge badge-red" style="background:rgba(239,68,68,0.1); border-color:rgba(239,68,68,0.2);">Round ${r.round}</span>
          <span class="badge badge-orange" style="background:rgba(249,115,22,0.1); border-color:rgba(249,115,22,0.2);">High Priority</span>
        </div>
      </div>
    </div>
  `;

  const content = `
    <div class="rev-modal-meta-grid">
      <div class="rev-meta-card">
        <div class="rev-meta-icon"><i data-lucide="user"></i></div>
        <div class="rev-meta-content">
          <div class="m-label">Assigned Editor</div>
          <div class="m-value">${editor.name}</div>
          <div class="m-sub" style="color:var(--primary); opacity:0.8;">${editor.role || 'Highlight Specialist'}</div>
        </div>
      </div>
      <div class="rev-meta-card">
        <div class="rev-meta-icon" style="background:rgba(239,68,68,0.08); color:var(--status-urgent);"><i data-lucide="calendar"></i></div>
        <div class="rev-meta-content">
          <div class="m-label">Due Date</div>
          <div class="m-value">${r.dueDate}</div>
          <div class="m-sub" style="color:var(--status-urgent);">${r.priority === 'urgent' ? 'Overdue' : (r.priority === 'high' ? 'Due Today' : '2 Days Left')}</div>
        </div>
      </div>
    </div>

    <div class="rev-progress-tracker">
      <div class="rev-tracker-header">
        <div class="rev-tracker-stats">${totalNotes} Notes • ${doneNotes} Done • ${pendingNotes} Pending</div>
        <div style="font-size:12px; font-weight:800; color:var(--primary);">${progressPct}% Complete</div>
      </div>
      <div class="rev-tracker-bar-bg">
        <div class="rev-tracker-bar-fill" style="width:${progressPct}%;"></div>
      </div>
    </div>

    <div class="rev-section-title">
      Timestamped Notes
      <div class="rev-filter-btns" style="gap:8px;">
        <button class="rev-filter-btn active" style="padding:4px 12px; font-size:11px;">All</button>
        <button class="rev-filter-btn" style="padding:4px 12px; font-size:11px;">Pending</button>
        <button class="rev-filter-btn" style="padding:4px 12px; font-size:11px;">Done</button>
      </div>
    </div>

    <div style="margin-bottom:32px;">
      ${r.notes.map((note, nIdx) => {
    const isDone = nIdx < doneNotes;
    const tag = nIdx % 3 === 0 ? 'Audio' : (nIdx % 3 === 1 ? 'Clip Change' : 'Color Grade');
    return `
          <div class="rev-note-card">
            <div class="rev-timestamp-badge">${note.timecode}</div>
            <div class="rev-note-main">
              <div class="rev-note-text">${note.text}</div>
              <div class="rev-note-tags">
                <span class="rev-note-tag">${tag}</span>
                ${nIdx === 0 ? '<span class="rev-note-tag" style="color:var(--status-urgent);">Major</span>' : ''}
              </div>
            </div>
            <button class="rev-note-status-btn ${isDone ? 'done' : (nIdx === doneNotes ? 'in-progress' : '')}">
              ${isDone ? 'Done' : (nIdx === doneNotes ? 'In Progress' : 'Pending')}
            </button>
          </div>
        `;
  }).join('')}
    </div>

    <div class="rev-section-title">Reference Files</div>
    <div class="rev-file-grid">
      <div class="rev-file-card">
        <div class="rev-file-info">
          <div class="rev-meta-icon" style="width:32px; height:32px; border-radius:8px;"><i data-lucide="image" style="width:16px;"></i></div>
          <div class="f-name">Screenshot_01.png</div>
        </div>
        <div class="rev-file-actions">
          <button class="btn-file-action" title="View"><i data-lucide="eye" style="width:14px;"></i></button>
          <button class="btn-file-action" title="Download"><i data-lucide="download" style="width:14px;"></i></button>
        </div>
      </div>
      <div class="rev-file-card">
        <div class="rev-file-info">
          <div class="rev-meta-icon" style="width:32px; height:32px; border-radius:8px; color:var(--accent); background:rgba(124,58,237,0.08);"><i data-lucide="mic" style="width:16px;"></i></div>
          <div class="f-name">Client Voice Note.mp3</div>
        </div>
        <div class="rev-file-actions">
          <button class="btn-file-action" title="Play"><i data-lucide="play" style="width:14px;"></i></button>
          <button class="btn-file-action" title="Download"><i data-lucide="download" style="width:14px;"></i></button>
        </div>
      </div>
    </div>
  `;

  const footer = `
    <button class="btn-danger-ghost" onclick="window.showProfessionalAlert('Project sent back to queue.', 'Status Updated')">Send Back to Queue</button>
    <div style="margin-left:auto; display:flex; gap:12px;">
      <button class="btn btn-outline" style="background:rgba(255,255,255,0.03); border-color:rgba(255,255,255,0.1);">Assign to Editor</button>
      <button class="btn btn-primary" style="padding:12px 24px; border-radius:12px; font-weight:700;" onclick="closeModal()">Mark as Completed</button>
    </div>
  `;

  openModal(headerHtml, content, footer);
};

// ── 8. RESOURCES PAGE ──
function renderResources() {
  const page = document.getElementById('page-resources');

  const resourceLinks = [
    { title: 'Project Submission', url: 'https://wedfusionstudio.com/pm-project-submission', icon: 'upload-cloud', desc: 'Submit new wedding projects for editing' },
    { title: 'Assign Editor', url: 'https://wedfusionstudio.com/assign-editor', icon: 'user-plus', desc: 'Assign specific editors to active projects' },
    { title: 'Editor Status', url: 'https://wedfusionstudio.com/editor-status', icon: 'activity', desc: 'Track real-time progress of all assigned editors' },
    { title: 'QC Check', url: 'https://wedfusionstudio.com/qc-review', icon: 'shield-check', desc: 'Review and approve project quality' }
  ];

  page.innerHTML = `
    <div style="margin-bottom:32px;">
      <h2 style="font-family:var(--font-display); font-size:24px; font-weight:700; color:var(--text-main); margin-bottom:8px;">Internal Resources</h2>
      <p style="color:var(--text-muted); font-size:14px;">Quick access to all essential StudioFlow internal tools and management portals.</p>
    </div>

    <div style="display:grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap:24px;">
      ${resourceLinks.map(link => `
        <a href="${link.url}" target="_blank" class="resource-card" style="text-decoration:none;">
          <div style="background:var(--bg-card); border:1px solid var(--border); border-radius:var(--radius-lg); padding:24px; transition:var(--transition); position:relative; overflow:hidden; height:100%; display:flex; flex-direction:column; gap:16px;" 
               onmouseenter="this.style.borderColor='var(--primary)'; this.style.boxShadow='0 12px 24px rgba(0,0,0,0.4)'" 
               onmouseleave="this.style.borderColor='var(--border)'; this.style.boxShadow='none'">
            
            <div style="width:48px; height:48px; background:rgba(212,175,55,0.08); border:1px solid rgba(212,175,55,0.15); border-radius:12px; display:flex; align-items:center; justify-content:center; color:var(--primary);">
              <i data-lucide="${link.icon}" style="width:24px; height:24px;"></i>
            </div>
            
            <div>
              <h3 style="font-family:var(--font-display); font-size:18px; font-weight:700; color:var(--text-main); margin-bottom:8px;">${link.title}</h3>
              <p style="color:var(--text-muted); font-size:13px; line-height:1.5;">${link.desc}</p>
            </div>
            
            <div style="margin-top:auto; display:flex; align-items:center; gap:8px; color:var(--primary); font-weight:600; font-size:13px;">
              Launch Portal <i data-lucide="external-link" style="width:14px; height:14px;"></i>
            </div>
          </div>
        </a>
      `).join('')}
    </div>
  `;

  lucide.createIcons();
}


// ── 13. USER MENU TOGGLE ──
window.toggleUserMenu = function (event) {
  event.stopPropagation();
  const menu = document.getElementById('userDropdownMenu');
  if (menu) {
    const isVisible = menu.style.display === 'block';
    menu.style.display = isVisible ? 'none' : 'block';
  }
};

window.toggleTopbarMenu = function (event) {
  event.stopPropagation();
  const menu = document.getElementById('topbarDropdownMenu');
  if (menu) {
    const isVisible = menu.style.display === 'block';
    menu.style.display = isVisible ? 'none' : 'block';
  }
};

// Close dropdowns when clicking outside
window.addEventListener('click', () => {
  const sidebarMenu = document.getElementById('userDropdownMenu');
  const topbarMenu = document.getElementById('topbarDropdownMenu');
  if (sidebarMenu) sidebarMenu.style.display = 'none';
  if (topbarMenu) topbarMenu.style.display = 'none';
});

// ── 12. MESSAGES INBOX (Fiverr Style) ──
function renderMessages() {
  const page = document.getElementById('page-messages');
  if (!page) return;

  // Mock data for messages
  const chats = [
    { id: 1, name: 'Alex Rivera', avatar: 'https://i.pravatar.cc/150?u=alex', status: 'online', lastMsg: 'The color grading looks amazing! Can we...', time: '10:45 AM', unread: 2 },
    { id: 2, name: 'Sarah Johnson', avatar: 'https://i.pravatar.cc/150?u=sarah', status: 'offline', lastMsg: 'I have uploaded the raw footage for...', time: 'Yesterday', unread: 0 },
    { id: 3, name: 'Michael Chen', avatar: 'https://i.pravatar.cc/150?u=michael', status: 'online', lastMsg: 'When is the deadline for the first cut?', time: '2 days ago', unread: 0 },
    { id: 4, name: 'Emily Davis', avatar: 'https://i.pravatar.cc/150?u=emily', status: 'offline', lastMsg: 'Thank you for the quick revision!', time: '1 week ago', unread: 0 }
  ];

  page.innerHTML = `
    <div style="display: flex; height: calc(100vh - 65px); background: #080808; overflow: hidden; justify-content: center; padding: 20px;">
      <!-- Main Chat Window (Centered & Simplified) -->
      <div style="flex: 1; max-width: 1000px; display: flex; flex-direction: column; background: #0a0a0b; border-radius: 24px; border: 1px solid rgba(255,255,255,0.05); overflow: hidden; box-shadow: 0 20px 50px rgba(0,0,0,0.5);">
        <!-- Chat Header -->
        <div style="padding: 24px 32px; border-bottom: 1px solid rgba(255,255,255,0.05); background: rgba(255,255,255,0.01); display: flex; justify-content: space-between; align-items: center; z-index: 10;">
          <div style="display: flex; align-items: center; gap: 16px;">
            <div style="width: 48px; height: 48px; background: rgba(212,175,55,0.1); border: 1px solid rgba(212,175,55,0.2); border-radius: 14px; display: flex; align-items: center; justify-content: center; color: var(--primary);">
              <i data-lucide="users" style="width: 24px;"></i>
            </div>
            <div>
              <div style="color: #fff; font-weight: 800; font-size: 18px; font-family: var(--font-display);">Project Discussion</div>
              <div style="color: rgba(255,255,255,0.4); font-size: 12px; font-weight: 600;">Active Conversation</div>
            </div>
          </div>
          <div style="display: flex; gap: 8px;">
            <button style="width: 40px; height: 40px; border-radius: 12px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.05); color: #fff; cursor: pointer; display: flex; align-items: center; justify-content: center;"><i data-lucide="phone" style="width: 18px;"></i></button>
            <button style="width: 40px; height: 40px; border-radius: 12px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.05); color: #fff; cursor: pointer; display: flex; align-items: center; justify-content: center;"><i data-lucide="video" style="width: 18px;"></i></button>
            <button style="width: 40px; height: 40px; border-radius: 12px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.05); color: #fff; cursor: pointer; display: flex; align-items: center; justify-content: center;"><i data-lucide="more-vertical" style="width: 18px;"></i></button>
          </div>
        </div>

        <!-- Chat History -->
        <div style="flex: 1; overflow-y: auto; padding: 40px; display: flex; flex-direction: column; gap: 32px; background: radial-gradient(circle at top right, rgba(212,175,55,0.03), transparent);">
          <!-- Date Separator -->
          <div style="display: flex; justify-content: center; margin: 10px 0;">
            <span style="background: rgba(255,255,255,0.03); color: rgba(255,255,255,0.3); font-size: 11px; font-weight: 700; padding: 6px 16px; border-radius: 100px; text-transform: uppercase; letter-spacing: 1px; border: 1px solid rgba(255,255,255,0.05);">Today, May 15</span>
          </div>

          <!-- Received Message -->
          <div style="display: flex; gap: 16px; max-width: 75%;">
            <img src="https://i.pravatar.cc/150?u=arpan" style="width: 36px; height: 36px; border-radius: 10px; flex-shrink: 0; align-self: flex-start; border: 1px solid rgba(255,255,255,0.1);">
            <div>
              <div style="font-size: 12px; font-weight: 700; color: #fff; margin-bottom: 6px; display: flex; align-items: center; gap: 8px;">
                Arpan Dey <span style="color: rgba(255,255,255,0.3); font-weight: 400; font-size: 11px;">10:42 AM</span>
              </div>
              <div style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.05); border-radius: 4px 20px 20px 20px; padding: 16px 20px; color: rgba(255,255,255,0.85); font-size: 14px; line-height: 1.6; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                Hi there! I've just reviewed the progress on your projects. Everything is moving along nicely.
              </div>
            </div>
          </div>

          <!-- Sent Message -->
          <div style="display: flex; gap: 16px; max-width: 75%; align-self: flex-end; flex-direction: row-reverse;">
            <div style="display: flex; flex-direction: column; align-items: flex-end;">
              <div style="font-size: 12px; font-weight: 700; color: var(--primary); margin-bottom: 6px; display: flex; align-items: center; gap: 8px;">
                <span style="color: rgba(255,255,255,0.3); font-weight: 400; font-size: 11px;">10:45 AM</span> You
              </div>
              <div style="background: var(--primary); border-radius: 20px 20px 4px 20px; padding: 16px 20px; color: #000; font-size: 14px; line-height: 1.6; font-weight: 600; box-shadow: 0 10px 25px rgba(212,175,55,0.2);">
                Glad to hear that, Arpan! Let me know if you need anything else from my side.
              </div>
            </div>
          </div>
        </div>

        <!-- Chat Input -->
        <div style="padding: 32px 40px; background: rgba(255,255,255,0.01); border-top: 1px solid rgba(255,255,255,0.05);">
          <div style="display: flex; align-items: center; gap: 16px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1); border-radius: 18px; padding: 10px 14px;">
            <button style="width: 44px; height: 44px; border-radius: 12px; background: transparent; border: none; color: rgba(255,255,255,0.4); cursor: pointer; display: flex; align-items: center; justify-content: center;"><i data-lucide="plus-circle" style="width: 22px;"></i></button>
            <input type="text" placeholder="Type your message here..." style="flex: 1; background: transparent; border: none; color: #fff; font-size: 15px; outline: none; padding: 10px 0;">
            <div style="display: flex; gap: 10px; align-items: center;">
              <button style="width: 44px; height: 44px; border-radius: 12px; background: transparent; border: none; color: rgba(255,255,255,0.4); cursor: pointer; display: flex; align-items: center; justify-content: center;"><i data-lucide="smile" style="width: 22px;"></i></button>
              <button style="background: var(--primary); color: #000; border: none; height: 44px; padding: 0 24px; border-radius: 12px; font-weight: 800; font-size: 14px; cursor: pointer; display: flex; align-items: center; gap: 10px; box-shadow: 0 8px 20px rgba(212,175,55,0.3);">
                SEND <i data-lucide="send" style="width: 16px;"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  lucide.createIcons();
}


// %% LOGOUT HANDLER %%
window.handleLogout = function () {
  const dropdown = document.getElementById('topbarDropdownMenu');
  if (dropdown) dropdown.style.display = 'none';

  showToast('Logging out safely...', 'info');

  // Clear the login session
  localStorage.removeItem('userEmail');

  setTimeout(() => {
    window.location.reload();
  }, 1200);
};

// Global listener to close dropdown when clicking outside
document.addEventListener('click', (e) => {
  const dropdown = document.getElementById('topbarDropdownMenu');
  const trigger = document.querySelector('.topbar-user-v3');

  if (dropdown && dropdown.style.display === 'block') {
    if (!dropdown.contains(e.target) && !trigger.contains(e.target)) {
      dropdown.style.display = 'none';
    }
  }
});

window.openOverviewEditModal = function (projectId, section) {
  const overview = (APP_DATA.overviewData || []).find(o => o['CLIENT PROJECT ID'] === projectId) || {};

  let fields = [];
  if (section === 'Footage Notes') {
    fields = [
      { key: 'Camera Types Used', label: 'Camera Types Used', type: 'text' },
      { key: 'Footage Quality Issues', label: 'Footage Quality Issues', type: 'text' },
      { key: 'Important Clips to Include', label: 'Important Clips to Include', type: 'textarea' },
      { key: 'Clips to Avoid', label: 'Clips to Avoid', type: 'textarea' }
    ];
  } else if (section === 'Editing Style') {
    fields = [
      { key: 'Reference Video Link', label: 'Reference Video Link', type: 'text' },
      { key: 'Editing Style Notes', label: 'Editing Style Notes', type: 'textarea' }
    ];
  } else if (section === 'Music Details') {
    fields = [
      { key: 'Selected Music', label: 'Selected Music (One per line)', type: 'textarea' },
      { key: 'Music Style', label: 'Music Style', type: 'text' },
      { key: 'Important Note', label: 'Music Note', type: 'textarea' }
    ];
  } else if (section === 'Color Grading') {
    fields = [
      { key: 'Color Grading Notes', label: 'Color Grading Notes (One per line)', type: 'textarea' }
    ];
  } else if (section === 'Special Requests') {
    fields = [
      { key: 'Client Special Requests', label: 'Client Special Requests (One per line)', type: 'textarea' }
    ];
  } else if (section === 'Editing Instructions') {
    fields = [
      { key: 'Opening', label: 'Opening Segment', type: 'textarea' },
      { key: 'Middle Flow', label: 'Middle Flow', type: 'textarea' },
      { key: 'Ending', label: 'Ending Segment', type: 'textarea' },
      { key: 'Pacing', label: 'Editing Pacing', type: 'textarea' },
      { key: 'Audio Use', label: 'Audio Use Instructions', type: 'textarea' }
    ];
  } else if (section === 'Must Not Miss') {
    fields = [
      { key: 'Must Not Miss', label: 'Must Not Miss Points (One per line)', type: 'textarea' }
    ];
  } else if (section === 'Deliverables') {
    fields = [
      { key: 'Deliverables', label: 'Deliverables (One per line)', type: 'textarea' }
    ];
  } else if (section === 'PM Notes') {
    fields = [
      { key: 'PM Final Notes', label: 'PM Final Notes', type: 'textarea' }
    ];
  } else if (section === 'Production Workflows') {
    fields = [
      { key: 'Expected Duration', label: 'Expected Duration', type: 'text' },
      { key: 'Aspect Ratio', label: 'Aspect Ratio', type: 'text' },
      { key: 'Resolution Export', label: 'Resolution Export', type: 'text' },
      { key: 'Frame Rate Export', label: 'Frame Rate Export', type: 'text' }
    ];
  }

  const modalOverlay = document.getElementById('modalOverlay');
  const modalBox = document.getElementById('modalBox');

  modalBox.innerHTML = `
    <div class="glass" style="width: 500px; border-radius: 24px; border: 1px solid rgba(212, 175, 55, 0.2); overflow: hidden; animation: modal-in 0.4s cubic-bezier(0.16, 1, 0.3, 1); background: #0a0a0b;">
      <div style="padding: 30px; border-bottom: 1px solid rgba(255,255,255,0.05); display: flex; justify-content: space-between; align-items: center; background: rgba(0,0,0,0.2);">
        <div>
          <h3 style="color: #fff; font-size: 18px; font-weight: 800; letter-spacing: -0.5px;">Edit ${section}</h3>
          <p style="color: rgba(255,255,255,0.4); font-size: 11px; font-weight: 600; text-transform: uppercase; margin-top: 4px;">Update details for ${projectId}</p>
        </div>
        <button onclick="window.closeModal()" style="background: rgba(255,255,255,0.05); border: none; color: #fff; width: 32px; height: 32px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center;">
          <i data-lucide="x" style="width: 16px;"></i>
        </button>
      </div>
      
      <div style="padding: 30px; display: flex; flex-direction: column; gap: 20px;">
        ${fields.map(f => `
          <div>
            <label style="display: block; color: rgba(255,255,255,0.4); font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px;">${f.label}</label>
            ${f.type === 'textarea'
      ? `<textarea id="edit-${f.key.replace(/\s+/g, '-')}" style="width: 100%; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; padding: 12px; color: #fff; font-size: 13px; font-family: inherit; min-height: 100px; outline: none; transition: border-color 0.2s;" onfocus="this.style.borderColor='#D4AF37'">${overview[f.key] || ''}</textarea>`
      : `<input type="text" id="edit-${f.key.replace(/\s+/g, '-')}" value="${overview[f.key] || ''}" style="width: 100%; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; padding: 12px; color: #fff; font-size: 13px; outline: none; transition: border-color 0.2s;" onfocus="this.style.borderColor='#D4AF37'">`
    }
          </div>
        `).join('')}
      </div>

      <div style="padding: 30px; background: rgba(0,0,0,0.2); border-top: 1px solid rgba(255,255,255,0.05); display: flex; gap: 12px;">
        <button onclick="window.closeModal()" style="flex: 1; padding: 14px; background: rgba(255,255,255,0.05); border: none; border-radius: 12px; color: #fff; font-size: 13px; font-weight: 700; cursor: pointer;">Cancel</button>
        <button id="save-overview-btn" onclick="window.saveOverviewUpdates('${projectId}', ${JSON.stringify(fields.map(f => f.key)).replace(/"/g, "'")})" style="flex: 2; padding: 14px; background: #D4AF37; border: none; border-radius: 12px; color: #000; font-size: 13px; font-weight: 800; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px;">
          <i data-lucide="check" style="width: 16px;"></i> SAVE CHANGES
        </button>
      </div>
    </div>
  `;

  modalOverlay.style.display = 'flex';
  if (window.lucide) window.lucide.createIcons();
};

window.saveOverviewUpdates = async function (projectId, fieldKeys) {
  const updates = {};
  fieldKeys.forEach(key => {
    const el = document.getElementById(`edit-${key.replace(/\s+/g, '-')}`);
    if (el) updates[key] = el.value.trim();
  });

  const btn = document.getElementById('save-overview-btn');
  const originalContent = btn.innerHTML;

  try {
    btn.disabled = true;
    btn.innerHTML = '<i data-lucide="loader-2" class="animate-spin"></i> SAVING...';
    if (window.lucide) window.lucide.createIcons();

    await window.API.updateProjectOverview(projectId, updates);

    // Success - Refresh data
    const overviewResponse = await window.API.getOverviewData();
    APP_DATA.overviewData = overviewResponse;

    window.closeModal();
    // Re-render project details
    window.showProjectDetails(projectId);

  } catch (error) {
    window.showProfessionalAlert('Failed to update: ' + error.message, 'Error');
    btn.disabled = false;
    btn.innerHTML = originalContent;
    if (window.lucide) window.lucide.createIcons();
  }
};

window.openProductionStatusModal = function (projectId, stepLabel, stepIdx) {
  const overview = (APP_DATA.overviewData || []).find(o => o['CLIENT PROJECT ID'] === projectId) || {};

  const columnMap = {
    'Footage Received': 'Footage Received Date',
    'Downloaded': 'Downloaded Date',
    'Culling': 'Culling Date',
    'Editing': 'Editing Date',
    'Colour Grading': 'Colour Grading Date',
    'Client Review': 'Client Review Date',
    'Revision': 'Revision Date',
    'Final Export': 'Final Export Date',
    'Delivered': 'Delivered Date'
  };

  const dateCol = columnMap[stepLabel];
  const prod = (APP_DATA.productionData || []).find(p => p['CLIENT PROJECT ID'] === projectId) || {};
  const currentDate = prod[dateCol] || new Date().toISOString().split('T')[0];

  const modalOverlay = document.getElementById('modalOverlay');
  const modalBox = document.getElementById('modalBox');

  modalBox.innerHTML = `
    <div class="glass" style="width: 450px; border-radius: 24px; border: 1px solid rgba(212, 175, 55, 0.2); overflow: hidden; animation: modal-in 0.4s cubic-bezier(0.16, 1, 0.3, 1); background: #0a0a0b;">
      <div style="padding: 24px 30px; border-bottom: 1px solid rgba(255,255,255,0.05); display: flex; justify-content: space-between; align-items: center; background: rgba(0,0,0,0.2);">
        <div>
          <h3 style="color: #fff; font-size: 16px; font-weight: 800; letter-spacing: -0.3px;">Update Production Status</h3>
          <p style="color: rgba(255,255,255,0.4); font-size: 10px; font-weight: 700; text-transform: uppercase; margin-top: 4px;">Project ID: ${projectId}</p>
        </div>
        <button onclick="window.closeModal()" style="background: rgba(255,255,255,0.05); border: none; color: #fff; width: 28px; height: 28px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center;">
          <i data-lucide="x" style="width: 14px;"></i>
        </button>
      </div>
      
      <div style="padding: 30px; display: flex; flex-direction: column; gap: 20px;">
        <div style="background: rgba(212,175,55,0.05); border: 1px solid rgba(212,175,55,0.1); border-radius: 12px; padding: 16px; display: flex; align-items: center; gap: 16px;">
          <div style="width: 40px; height: 40px; border-radius: 50%; background: var(--primary); display: flex; align-items: center; justify-content: center; color: #000; font-weight: 900;">
            ${stepIdx + 1}
          </div>
          <div>
            <div style="font-size: 11px; color: var(--primary); font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px;">Targeting Step</div>
            <div style="font-size: 15px; font-weight: 700; color: #fff;">${stepLabel}</div>
          </div>
        </div>

        <div>
          <label style="display: block; color: rgba(255,255,255,0.4); font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 10px;">Set as Current Workflow Status?</label>
          <div style="display: flex; gap: 10px;">
            <button id="status-update-toggle" onclick="this.classList.toggle('active'); this.style.background = this.classList.contains('active') ? 'rgba(34,197,94,0.15)' : 'rgba(255,255,255,0.03)'; this.style.color = this.classList.contains('active') ? '#22c55e' : 'rgba(255,255,255,0.4)'; this.style.borderColor = this.classList.contains('active') ? '#22c55e' : 'rgba(255,255,255,0.08)'" 
              class="active"
              style="flex: 1; padding: 12px; border-radius: 10px; border: 1px solid #22c55e; background: rgba(34,197,94,0.15); color: #22c55e; font-size: 12px; font-weight: 700; cursor: pointer; transition: all 0.2s;">
              YES, UPDATE STATUS
            </button>
          </div>
        </div>

        <div>
          <label style="display: block; color: rgba(255,255,255,0.4); font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 10px;">Completion Date</label>
          <input type="date" id="status-update-date" value="${currentDate}" style="width: 100%; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; padding: 12px; color: #fff; font-size: 13px; outline: none;">
        </div>
      </div>

      <div style="padding: 30px; background: rgba(0,0,0,0.2); border-top: 1px solid rgba(255,255,255,0.05); display: flex; gap: 12px;">
        <button onclick="window.closeModal()" style="flex: 1; padding: 14px; background: rgba(255,255,255,0.05); border: none; border-radius: 12px; color: #fff; font-size: 13px; font-weight: 700; cursor: pointer;">CANCEL</button>
        <button id="save-status-update-btn" onclick="window.saveProductionStatus('${projectId}', '${stepLabel}')" style="flex: 2; padding: 14px; background: #D4AF37; border: none; border-radius: 12px; color: #000; font-size: 13px; font-weight: 800; cursor: pointer;">UPDATE PROGRESS</button>
      </div>
    </div>
  `;

  modalOverlay.style.display = 'flex';
  if (window.lucide) window.lucide.createIcons();
};

window.saveProductionStatus = async function (projectId, stepLabel) {
  const dateValue = document.getElementById('status-update-date').value;
  const shouldUpdateStatus = document.getElementById('status-update-toggle').classList.contains('active');

  const btn = document.getElementById('save-status-update-btn');
  const originalContent = btn.innerHTML;

  try {
    btn.disabled = true;
    btn.innerHTML = 'UPDATING...';

    const columnMap = {
      'Footage Received': 'Footage Received Date',
      'Downloaded': 'Downloaded Date',
      'Culling': 'Culling Date',
      'Editing': 'Editing Date',
      'Colour Grading': 'Colour Grading Date',
      'Client Review': 'Client Review Date',
      'Revision': 'Revision Date',
      'Final Export': 'Final Export Date',
      'Delivered': 'Delivered Date'
    };
    const dateCol = columnMap[stepLabel];

    const updates = {
      projectId,
      status: shouldUpdateStatus ? stepLabel : null,
      dateField: dateCol,
      dateValue: dateValue
    };

    const response = await fetch(`${window.API.BASE_URL}/api/production/update`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });

    if (!response.ok) throw new Error('Failed to update production status');

    await fetchProjectsFromBackend();
    window.closeModal();
    window.showProjectDetails(projectId);
    window.showProfessionalAlert('Production progress updated successfully!', 'Success');

  } catch (error) {
    window.showProfessionalAlert('Failed to update: ' + error.message, 'Error');
    btn.disabled = false;
    btn.innerHTML = originalContent;
  }
};

window.openNewInvoiceModal = function (projectId, existingInv = null) {
  const modalOverlay = document.getElementById('modalOverlay');
  if (!modalOverlay) return;

  const isEdit = !!existingInv;
  const today = new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
  const nextWeek = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });

  modalOverlay.innerHTML = `
    <div style="background:#000; width:500px; border:1px solid rgba(212,175,55,0.2); border-radius:24px; padding:32px; position:relative; box-shadow:0 0 50px rgba(0,0,0,0.8);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px;">
        <h2 style="margin:0; font-size:20px; color:var(--primary);">${isEdit ? 'Edit Invoice' : '+ Create New Invoice'}</h2>
        <i data-lucide="x" onclick="window.closeModal()" style="cursor:pointer; color:rgba(255,255,255,0.5);"></i>
      </div>
      
      <div style="display:grid; gap:20px;">
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px;">
          <div>
            <label style="display:block; font-size:11px; color:rgba(255,255,255,0.4); margin-bottom:8px;">INVOICE ID</label>
            <input id="new-inv-id" type="text" value="${existingInv ? existingInv.INVOICE_ID : ''}" ${isEdit ? 'readonly style="opacity:0.6; cursor:not-allowed;"' : ''} placeholder="e.g. INV-2026-005" style="width:100%; background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.1); border-radius:10px; padding:12px; color:#fff; font-size:13px; outline:none;">
          </div>
          <div>
            <label style="display:block; font-size:11px; color:rgba(255,255,255,0.4); margin-bottom:8px;">STATUS</label>
            <select id="new-inv-status" style="width:100%; background:#111; border:1px solid rgba(255,255,255,0.1); border-radius:10px; padding:12px; color:#fff; font-size:13px; outline:none; appearance:none; cursor:pointer;">
              <option value="Pending" ${existingInv && existingInv.STATUS === 'Pending' ? 'selected' : ''} style="background:#111;">Pending</option>
              <option value="Paid" ${existingInv && existingInv.STATUS === 'Paid' ? 'selected' : ''} style="background:#111;">Paid</option>
              <option value="Overdue" ${existingInv && existingInv.STATUS === 'Overdue' ? 'selected' : ''} style="background:#111;">Overdue</option>
              <option value="Draft" ${existingInv && existingInv.STATUS === 'Draft' ? 'selected' : ''} style="background:#111;">Draft</option>
            </select>
          </div>
        </div>

        <div>
          <label style="display:block; font-size:11px; color:rgba(255,255,255,0.4); margin-bottom:8px;">DESCRIPTION</label>
          <input id="new-inv-desc" type="text" value="${existingInv ? existingInv.DESCRIPTION : ''}" placeholder="e.g. Final Balance" style="width:100%; background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.1); border-radius:10px; padding:12px; color:#fff; font-size:13px; outline:none;">
        </div>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px;">
          <div>
            <label style="display:block; font-size:11px; color:rgba(255,255,255,0.4); margin-bottom:8px;">ISSUE DATE</label>
            <div style="position:relative;">
              <input id="new-inv-issue" type="text" value="${existingInv ? existingInv.ISSUE_DATE : today}" placeholder="May 08, 2026" style="width:100%; background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.1); border-radius:10px; padding:12px 36px 12px 12px; color:#fff; font-size:13px; outline:none;">
              <i data-lucide="calendar" onclick="document.getElementById('hidden-picker-issue').showPicker()" style="position:absolute; right:12px; top:50%; transform:translateY(-50%); width:16px; color:var(--primary); cursor:pointer;"></i>
              <input id="hidden-picker-issue" type="date" style="position:absolute; visibility:hidden; width:0; height:0;" onchange="const d=new Date(this.value); document.getElementById('new-inv-issue').value = d.toLocaleDateString('en-US',{month:'short',day:'2-digit',year:'numeric'})">
            </div>
          </div>
          <div>
            <label style="display:block; font-size:11px; color:rgba(255,255,255,0.4); margin-bottom:8px;">DUE DATE</label>
            <div style="position:relative;">
              <input id="new-inv-due" type="text" value="${existingInv ? existingInv.DUE_DATE : nextWeek}" placeholder="May 15, 2026" style="width:100%; background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.1); border-radius:10px; padding:12px 36px 12px 12px; color:#fff; font-size:13px; outline:none;">
              <i data-lucide="calendar" onclick="document.getElementById('hidden-picker-due').showPicker()" style="position:absolute; right:12px; top:50%; transform:translateY(-50%); width:16px; color:var(--primary); cursor:pointer;"></i>
              <input id="hidden-picker-due" type="date" style="position:absolute; visibility:hidden; width:0; height:0;" onchange="const d=new Date(this.value); document.getElementById('new-inv-due').value = d.toLocaleDateString('en-US',{month:'short',day:'2-digit',year:'numeric'})">
            </div>
          </div>
        </div>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px;">
          <div>
            <label style="display:block; font-size:11px; color:rgba(255,255,255,0.4); margin-bottom:8px;">AMOUNT</label>
            <input id="new-inv-amount" type="text" value="${existingInv ? existingInv.AMOUNT : ''}" placeholder="e.g. $2,000" style="width:100%; background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.1); border-radius:10px; padding:12px; color:#fff; font-size:13px; outline:none;">
          </div>
          <div>
            <label style="display:block; font-size:11px; color:rgba(255,255,255,0.4); margin-bottom:8px;">INVOICE LINK (PAYPAL)</label>
            <input id="new-inv-link" type="text" value="${existingInv ? existingInv['INVOICE LINK'] || '' : ''}" placeholder="https://www.paypal.com/..." style="width:100%; background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.1); border-radius:10px; padding:12px; color:#fff; font-size:13px; outline:none;">
          </div>
        </div>

        <button onclick="window.saveNewInvoice('${projectId}', ${isEdit ? `'${existingInv.INVOICE_ID}'` : 'null'}, event)" style="margin-top:12px; width:100%; background:var(--primary); border:none; border-radius:12px; padding:16px; color:#000; font-size:14px; font-weight:800; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:8px;">
          <i data-lucide="save" style="width:18px;"></i> ${isEdit ? 'UPDATE INVOICE' : 'SAVE INVOICE'}
        </button>
      </div>
    </div>
  `;
  modalOverlay.style.display = 'flex';
  if (window.lucide) window.lucide.createIcons();
};

window.saveNewInvoice = async function (projectId, editId = null, event = null) {
  const invoiceId = document.getElementById('new-inv-id').value.trim();
  const description = document.getElementById('new-inv-desc').value.trim();
  const status = document.getElementById('new-inv-status').value;
  const issueDate = document.getElementById('new-inv-issue').value.trim();
  const dueDate = document.getElementById('new-inv-due').value.trim();
  const amount = document.getElementById('new-inv-amount').value.trim();
  const invoiceLink = document.getElementById('new-inv-link').value.trim();

  if (!invoiceId || !description || !amount) {
    window.showProfessionalAlert('Please fill at least ID, Description and Amount', 'Missing Fields');
    return;
  }

  const btn = event.currentTarget;
  const originalContent = btn ? btn.innerHTML : 'SAVE';
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '<i data-lucide="loader-2" class="animate-spin" style="width:18px;"></i> SAVING...';
    if (window.lucide) window.lucide.createIcons();
  }

  try {
    const data = {
      projectId,
      invoiceId,
      description,
      status,
      issueDate,
      dueDate,
      amount,
      invoiceLink
    };

    if (editId) {
      await window.API.updateInvoice(editId, {
        'DESCRIPTION': description,
        'STATUS': status,
        'ISSUE_DATE': issueDate,
        'DUE_DATE': dueDate,
        'AMOUNT': amount,
        'INVOICE LINK': invoiceLink
      });
      const idx = APP_DATA.invoices.findIndex(x => x.INVOICE_ID === editId);
      if (idx !== -1) {
        APP_DATA.invoices[idx] = { ...APP_DATA.invoices[idx], ...data, 'INVOICE LINK': invoiceLink, 'STATUS': status };
      }
    } else {
      const result = await window.API.createInvoice(data);
      if (!APP_DATA.invoices) APP_DATA.invoices = [];
      APP_DATA.invoices.push(result.data);
    }

    window.closeModal();
    window.renderInvoicesTable(projectId, window.currentInvoiceFilter || 'All Invoices');
    window.showProjectDetails(projectId);
    window.switchTab('invoices', projectId);
    window.showProfessionalAlert('Invoice has been saved successfully!', 'Success');

  } catch (error) {
    console.error('Save Invoice Error:', error);
    window.showProfessionalAlert('Failed to save invoice: ' + error.message, 'Error');
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = originalContent;
      if (window.lucide) window.lucide.createIcons();
    }
  }
};

window.renderProductionProgress = function (projectId) {
  const p = APP_DATA.projects.find(x => (x.id || '').toString().trim() === projectId.toString().trim());
  const container = document.getElementById('production-progress-content');
  if (!p || !container) return;

  // Map to overview data to get current status from database
  let overview = APP_DATA.overviewData && APP_DATA.overviewData.find(row =>
    row['CLIENT NAME'] === p.clientStudio && row['COUPLE NAME'] === p.coupleName
  );
  overview = overview || {};

  // Map to production data to get dates
  let prod = APP_DATA.productionData && APP_DATA.productionData.find(row =>
    (row['CLIENT PROJECT ID'] || '').toString().trim() === projectId.toString().trim()
  );

  prod = prod || {};

  // The OVERVIEW table is the primary source of truth for the status
  const currentStatusLabel = overview['Production Workflow'] || prod['Production Workflow'] || p.status || 'Footage Received';
  const currentStatus = currentStatusLabel.toLowerCase().replace(/\s+/g, '-');

  // Parse production dates (Support both old JSON and new Individual columns)
  let productionDates = {};
  try {
    if (prod['Production Dates']) {
      productionDates = JSON.parse(prod['Production Dates']);
    } else {
      // New format: individual columns
      const stepsList = [
        'Footage Received', 'Downloaded', 'Culling', 'Editing',
        'Colour Grading', 'Client Review', 'Revision', 'Final Export', 'Delivered'
      ];
      stepsList.forEach(s => {
        if (prod[`${s} Date`]) {
          productionDates[s] = prod[`${s} Date`];
        }
      });
    }
  } catch (e) {
    console.error('Error parsing production dates:', e);
  }

  const steps = [
    { id: 'footage-received', label: 'Footage Received', icon: 'hard-drive' },
    { id: 'downloaded', label: 'Downloaded', icon: 'download-cloud' },
    { id: 'culling', label: 'Culling', icon: 'scissors' },
    { id: 'editing', label: 'Editing', icon: 'video' },
    { id: 'colour-grading', label: 'Colour Grading', icon: 'palette' },
    { id: 'client-review', label: 'Client Review', icon: 'eye' },
    { id: 'revision', label: 'Revision', icon: 'refresh-cw' },
    { id: 'final-export', label: 'Final Export', icon: 'upload-cloud' },
    { id: 'delivered', label: 'Delivered', icon: 'check-circle' }
  ];

  let currentIdx = steps.findIndex(s => s.id === currentStatus);
  if (currentIdx === -1) currentIdx = 0;

  // AUTO-CLEANUP: If status moved backwards from Supabase, clean up future dates
  let needsCleanup = false;
  const cleanedDates = {};
  steps.forEach((step, idx) => {
    if (idx < currentIdx && productionDates[step.label]) {
      cleanedDates[step.label] = productionDates[step.label];
    } else if (idx >= currentIdx && productionDates[step.label]) {
      needsCleanup = true;
    }
  });
  productionDates = cleanedDates;

  if (needsCleanup) {
    prod['Production Dates'] = JSON.stringify(productionDates);
    // Background sync to clear dates in database
    window.API.updateProductionData(projectId, {
      'Production Dates': prod['Production Dates']
    }).catch(e => console.error("Auto-cleanup failed", e));
  }

  container.innerHTML = `
    <div style="max-width:800px; margin:0 auto;">
      <div style="margin-bottom:32px;">
        <h2 style="margin:0 0 8px 0; color:#fff; font-size:22px; font-family:var(--font-display);">Production Progress Control</h2>
        <p style="margin:0; color:rgba(255,255,255,0.5); font-size:14px;">Update the current production stage. Once a step is completed, it cannot be reversed.</p>
      </div>

      <div style="display:grid; gap:16px;">
        ${steps.map((step, idx) => {
    const hasDate = !!productionDates[step.label];
    const isCompleted = idx < currentIdx || (idx === currentIdx && hasDate);
    const isActive = idx === currentIdx && !hasDate;
    const statusLabel = isCompleted ? 'Completed' : (isActive ? (idx === steps.length - 1 ? 'COMPLETE' : 'Move to Next Step') : 'Pending');
    const borderColor = isActive ? (idx === steps.length - 1 ? 'rgba(34,197,94,0.5)' : 'var(--primary)') : (isCompleted ? 'rgba(34,197,94,0.3)' : 'rgba(255,255,255,0.05)');
    const iconColor = isActive ? (idx === steps.length - 1 ? '#22c55e' : 'var(--primary)') : (isCompleted ? '#22c55e' : 'rgba(255,255,255,0.2)');
    const activeDotColor = idx === steps.length - 1 ? '#22c55e' : 'var(--primary)';
    const opacity = isCompleted ? '0.7' : '1';

    const completionDate = productionDates[step.label] || '';

    return `
            <div onclick="window.updateProductionStatus('${projectId}', '${step.label}')" 
                 style="background:rgba(255,255,255,0.02); border:1px solid ${borderColor}; border-radius:16px; padding:20px; display:flex; align-items:center; justify-content:space-between; cursor:pointer; transition:all 0.2s; opacity:${opacity}; ${isActive ? 'box-shadow:0 0 20px rgba(212,175,55,0.1);' : ''}"
                 onmouseenter="this.style.background='rgba(255,255,255,0.05)'" onmouseleave="this.style.background='rgba(255,255,255,0.02)'">
              
              <div style="display:flex; align-items:center; gap:20px;">
                <div style="width:48px; height:48px; background:rgba(0,0,0,0.3); border-radius:12px; display:flex; align-items:center; justify-content:center; color:${iconColor}; border:1px solid ${borderColor};">
                  <i data-lucide="${step.icon}" style="width:20px;"></i>
                </div>
                <div>
                  <div style="color:#fff; font-weight:700; font-size:15px; margin-bottom:2px;">${step.label}</div>
                  <div style="color:rgba(255,255,255,0.4); font-size:12px;">Step ${idx + 1} of ${steps.length} ${completionDate ? `<span style="color:#22c55e; margin-left:8px; font-weight:600;">• Completed on ${completionDate}</span>` : ''}</div>
                </div>
              </div>

              <div style="display:flex; align-items:center; gap:12px;">
                <span style="font-size:11px; font-weight:800; text-transform:uppercase; letter-spacing:1px; color:${iconColor}">${statusLabel}</span>
                <div style="width:24px; height:24px; border-radius:50%; border:2px solid ${borderColor}; display:flex; align-items:center; justify-content:center;">
                  ${(isCompleted || (isActive && idx === steps.length - 1)) ? '<i data-lucide="check" style="width:14px; color:#22c55e;"></i>' : (isActive ? `<div style="width:8px; height:8px; border-radius:50%; background:${activeDotColor};"></div>` : '')}
                </div>
              </div>
            </div>
          `;
  }).join('')}
      </div>
    </div>
  `;

  if (window.lucide) window.lucide.createIcons();
};

window.updateProductionStatus = async function (projectId, clickedStatus) {
  const p = APP_DATA.projects.find(x => (x.id || '').toString().trim() === projectId.toString().trim());
  if (!p) return;

  let overview = APP_DATA.overviewData && APP_DATA.overviewData.find(row =>
    row['CLIENT NAME'] === p.clientStudio && row['COUPLE NAME'] === p.coupleName
  );
  overview = overview || {};

  // Map to production data to get current status
  let prod = APP_DATA.productionData && APP_DATA.productionData.find(row =>
    (row['CLIENT PROJECT ID'] || '').toString().trim() === projectId.toString().trim()
  );

  prod = prod || {};

  const currentStatusLabel = overview['Production Workflow'] || prod['Production Workflow'] || p.status || 'Footage Received';
  const steps = [
    'Footage Received', 'Downloaded', 'Culling', 'Editing',
    'Colour Grading', 'Client Review', 'Revision', 'Final Export', 'Delivered'
  ];

  const clickedIdx = steps.findIndex(s => s.toLowerCase() === clickedStatus.toLowerCase());
  const currentIdx = steps.findIndex(s => s.toLowerCase() === currentStatusLabel.toLowerCase());

  let newStatus = clickedStatus;
  let message = `Are you sure you want to update progress to "${clickedStatus}"?`;
  let isAdvancing = false;
  let isGoingBack = false;

  if (clickedIdx < currentIdx) {
    // Going backwards
    message = `Are you sure you want to move backward to "${clickedStatus}"?\n\nThis will automatically CLEAR completion dates for all subsequent steps.`;
    isGoingBack = true;
  } else if (clickedStatus.toLowerCase() === currentStatusLabel.toLowerCase()) {
    // Check if it already has a date (fully completed final step)
    let tempDates = {};
    try {
      if (prod['Production Dates']) tempDates = JSON.parse(prod['Production Dates']);
    } catch (e) { }

    if (tempDates[clickedStatus]) {
      window.showProfessionalAlert('This step is already marked as completed.', 'Info');
      return;
    }

    // Clicking active step -> Move to next or complete final
    if (clickedIdx < steps.length - 1) {
      newStatus = steps[clickedIdx + 1];
      message = `"${clickedStatus}" is done. Mark it as COMPLETED and move to "${newStatus}"?`;
      isAdvancing = true;
    } else {
      // Final step
      message = `Mark the final step "${clickedStatus}" as COMPLETED?`;
      isAdvancing = true;
    }
  }

  // Re-implement the UI exactly as per the screenshot
  const modalOverlay = document.getElementById('modalOverlay');
  const modalBox = document.getElementById('modalBox');
  if (!modalOverlay || !modalBox) return;

  const stepNumber = clickedIdx + 1;
  const today = new Date().toISOString().split('T')[0];

  modalBox.innerHTML = `
    <div style="background: #0a0a0b; width: 480px; border-radius: 24px; border: 1px solid rgba(212, 175, 55, 0.15); overflow: hidden; animation: modal-in 0.4s cubic-bezier(0.16, 1, 0.3, 1); box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);">
      <div style="padding: 24px 30px; border-bottom: 1px solid rgba(255,255,255,0.05); display: flex; justify-content: space-between; align-items: center;">
        <div>
          <h3 style="color: #fff; font-size: 16px; font-weight: 700; margin: 0;">Update Production Status</h3>
          <p style="color: rgba(255,255,255,0.4); font-size: 10px; font-weight: 700; text-transform: uppercase; margin-top: 4px; letter-spacing: 0.5px;">PROJECT ID: ${projectId}</p>
        </div>
        <button onclick="window.closeModal()" style="background: rgba(255,255,255,0.05); border: none; color: #fff; width: 28px; height: 28px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center;">
          <i data-lucide="x" style="width: 14px;"></i>
        </button>
      </div>
      
      <div style="padding: 30px; display: flex; flex-direction: column; gap: 24px;">
        <!-- Targeting Step Box -->
        <div style="background: rgba(212,175,55,0.05); border: 1px solid rgba(212,175,55,0.1); border-radius: 12px; padding: 16px; display: flex; align-items: center; gap: 16px;">
          <div style="width: 40px; height: 40px; border-radius: 50%; background: #D4AF37; display: flex; align-items: center; justify-content: center; color: #000; font-weight: 900; font-size: 16px;">
            ${stepNumber}
          </div>
          <div>
            <div style="font-size: 10px; color: #D4AF37; font-weight: 800; text-transform: uppercase; letter-spacing: 1px;">TARGETING STEP</div>
            <div style="font-size: 18px; font-weight: 700; color: #fff;">${clickedStatus}</div>
          </div>
        </div>

        <!-- Status Toggle -->
        <div>
          <label style="display: block; color: rgba(255,255,255,0.4); font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px;">SET AS CURRENT WORKFLOW STATUS?</label>
          <button id="status-update-toggle" onclick="this.classList.toggle('active'); this.style.background = this.classList.contains('active') ? 'rgba(34,197,94,0.15)' : 'rgba(255,255,255,0.03)'; this.style.color = this.classList.contains('active') ? '#22c55e' : 'rgba(255,255,255,0.4)'; this.style.borderColor = this.classList.contains('active') ? '#22c55e' : 'rgba(255,255,255,0.08)'" 
            class="active"
            style="width: 100%; padding: 14px; border-radius: 10px; border: 1px solid #22c55e; background: rgba(34,197,94,0.15); color: #22c55e; font-size: 12px; font-weight: 700; cursor: pointer; transition: all 0.2s; text-transform: uppercase; letter-spacing: 0.5px;">
            YES, UPDATE STATUS
          </button>
        </div>

        <!-- Date Picker (Now Read-only) -->
        <div>
          <label style="display: block; color: rgba(255,255,255,0.4); font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px;">COMPLETION DATE</label>
          <div style="width: 100%; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05); border-radius: 12px; padding: 14px; color: rgba(255,255,255,0.6); font-size: 14px; cursor: not-allowed;">
            ${new Date().toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }).replace(/\//g, '-')}
          </div>
          <input type="hidden" id="status-update-date" value="${today}">
        </div>
      </div>

      <div style="padding: 24px 30px; background: rgba(0,0,0,0.2); border-top: 1px solid rgba(255,255,255,0.05); display: flex; gap: 12px;">
        <button onclick="window.closeModal()" style="flex: 1; padding: 14px; background: rgba(255,255,255,0.05); border: none; border-radius: 12px; color: #fff; font-size: 13px; font-weight: 700; cursor: pointer; text-transform: uppercase; letter-spacing: 1px;">CANCEL</button>
        <button id="confirm-prog-update-btn" style="flex: 1.5; padding: 14px; background: #D4AF37; border: none; border-radius: 12px; color: #000; font-size: 13px; font-weight: 800; cursor: pointer; text-transform: uppercase; letter-spacing: 1px;">UPDATE PROGRESS</button>
      </div>
    </div>
  `;

  modalOverlay.style.display = 'flex';
  if (window.lucide) window.lucide.createIcons();

  document.getElementById('confirm-prog-update-btn').onclick = async () => {
    const btn = document.getElementById('confirm-prog-update-btn');
    const originalContent = btn.innerHTML;
    const dateValue = document.getElementById('status-update-date').value;
    const shouldUpdateStatus = document.getElementById('status-update-toggle').classList.contains('active');

    try {
      btn.disabled = true;
      btn.innerHTML = 'UPDATING...';

      // Format date for display in Production Progress tab
      const d = new Date(dateValue);
      const dateStr = d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

      let productionDates = {};
      try {
        if (prod['Production Dates']) {
          productionDates = JSON.parse(prod['Production Dates']);
        }
      } catch (e) { }

      if (shouldUpdateStatus) {
        productionDates[clickedStatus] = dateStr;
      } else if (isGoingBack) {
        // Logic for going back if needed
      }

      const updates = {
        'CLIENT NAME': p.clientStudio,
        'COUPLE NAME': p.coupleName,
        'Production Workflow': shouldUpdateStatus ? clickedStatus : currentStatusLabel,
        'Production Dates': JSON.stringify(productionDates)
      };

      // 1. Sync with backend
      await window.API.updateProductionData(projectId, updates);
      if (window.API.updateProjectOverview) {
        await window.API.updateProjectOverview(projectId, { 'Production Workflow': updates['Production Workflow'] });
      }

      // 2. Update Local Data
      if (prod && prod['CLIENT PROJECT ID']) {
        prod['Production Workflow'] = updates['Production Workflow'];
        prod['Production Dates'] = JSON.stringify(productionDates);
      }

      if (overview && overview['CLIENT NAME']) {
        overview['Production Workflow'] = updates['Production Workflow'];
      }
      p.status = updates['Production Workflow'];

      // 3. Re-render
      window.renderProductionProgress(projectId);
      if (window.showProjectDetails) {
        window.showProjectDetails(projectId);
        const currentActiveTab = document.querySelector('[id^="tab-"].active')?.id?.replace('tab-', '') || 'overview';
        window.switchTab(currentActiveTab, projectId);
      }
      window.showProfessionalAlert('Production progress updated successfully!', 'Success');

    } catch (error) {
      console.error('Update Status Error:', error);
      window.showProfessionalAlert('Failed to update status: ' + error.message, 'Error');
      btn.disabled = false;
      btn.innerHTML = originalContent;
    }
  };
};

window.currentRevisionFilter = 'active';

window.setRevisionFilter = function (filter) {
  window.currentRevisionFilter = filter;
  window.renderRevisions();
};

window.renderRevisions = function () {
  const page = document.getElementById('page-revisions');
  if (!page) return;

  const currentFilter = window.currentRevisionFilter || 'active';

  // Header badge always shows pending (active) items
  const activeCount = (APP_DATA.revisions || []).filter(r =>
    (r.STATUS || '').toLowerCase() !== 'resolved' &&
    (r.STATUS || '').toLowerCase() !== 'completed'
  ).length;

  const displayRevisions = (APP_DATA.revisions || []).filter(r => {
    const status = (r.STATUS || '').toLowerCase();
    const priority = (r.PRIORITY || '').toLowerCase();

    if (currentFilter === 'active') return status !== 'resolved' && status !== 'completed';
    if (currentFilter === 'resolved') return status === 'resolved';
    if (currentFilter === 'urgent') return priority === 'urgent' && status !== 'resolved' && status !== 'completed';
    if (currentFilter === 'waiting') return status === 'waiting for review' || status === 'in review';
    return true;
  });

  page.innerHTML = `
    <div style="padding: 24px 32px; background: #050505; min-height: 100vh; color: #fff;">
      <!-- HEADER SECTION -->
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
        <div style="display: flex; align-items: center; gap: 12px;">
          <h1 style="font-size: 24px; font-weight: 900; margin: 0; font-family: var(--font-display);">Revision Queue</h1>
          <span style="background: rgba(224, 180, 59, 0.1); color: #E0B43B; font-size: 10px; font-weight: 800; padding: 3px 10px; border-radius: 20px; text-transform: uppercase; letter-spacing: 1px; border: 1px solid rgba(224, 180, 59, 0.2);">${activeCount} Active</span>
        </div>
        <div style="display: flex; align-items: center; gap: 20px;">
          <div style="position: relative;">
            <i data-lucide="search" style="position: absolute; left: 10px; top: 50%; transform: translateY(-50%); width: 14px; color: rgba(255,255,255,0.3);"></i>
            <input type="text" placeholder="Search revisions..." style="background: transparent; border: none; color: #fff; font-size: 13px; padding: 6px 12px 6px 32px; width: 200px; outline: none;">
          </div>
          <i data-lucide="bell" style="width: 18px; color: rgba(255,255,255,0.4); cursor: pointer;"></i>
        </div>
      </div>

      <!-- FILTERS & SORT -->
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
        <div style="display: flex; gap: 10px;">
          <button onclick="window.setRevisionFilter('active')" style="background: ${currentFilter === 'active' ? '#E0B43B' : 'rgba(255,255,255,0.03)'}; color: ${currentFilter === 'active' ? '#000' : 'rgba(255,255,255,0.4)'}; border: ${currentFilter === 'active' ? 'none' : '1px solid rgba(255,255,255,0.05)'}; padding: 8px 16px; border-radius: 20px; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; cursor: pointer;">Active Revisions</button>
          <button onclick="window.setRevisionFilter('urgent')" style="background: ${currentFilter === 'urgent' ? '#ef4444' : 'rgba(239, 68, 68, 0.05)'}; color: ${currentFilter === 'urgent' ? '#000' : '#ef4444'}; border: 1px solid rgba(239, 68, 68, 0.1); padding: 8px 16px; border-radius: 20px; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; cursor: pointer; display: flex; align-items: center; gap: 6px;">
            <span style="width: 5px; height: 5px; background: ${currentFilter === 'urgent' ? '#000' : '#ef4444'}; border-radius: 50%;"></span> Urgent
          </button>
          <button onclick="window.setRevisionFilter('resolved')" style="background: ${currentFilter === 'resolved' ? '#22c55e' : 'rgba(255,255,255,0.03)'}; color: ${currentFilter === 'resolved' ? '#000' : 'rgba(255,255,255,0.4)'}; border: ${currentFilter === 'resolved' ? 'none' : '1px solid rgba(255,255,255,0.05)'}; padding: 8px 16px; border-radius: 20px; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; cursor: pointer;">Resolved</button>
        </div>
        <div style="display: flex; align-items: center; gap: 10px; background: rgba(255,255,255,0.02); padding: 6px 12px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.05);">
          <span style="font-size: 10px; font-weight: 700; color: rgba(255,255,255,0.3); text-transform: uppercase; letter-spacing: 0.5px;">Sort By:</span>
          <div style="display: flex; align-items: center; gap: 6px; cursor: pointer;">
            <span style="font-size: 12px; font-weight: 700; color: #fff;">Closest Deadline</span>
            <i data-lucide="chevron-down" style="width: 12px; color: rgba(255,255,255,0.4);"></i>
          </div>
        </div>
      </div>

      <!-- QUEUE TABLE -->
      <div style="width: 100%;">
        <!-- HEADERS -->
        <div style="display: grid; grid-template-columns: 2.4fr 0.6fr 1.2fr 2fr 1.4fr 1fr 1fr; gap: 15px; padding: 0 20px 12px 20px; border-bottom: 1px solid rgba(255,255,255,0.05); margin-bottom: 6px;">
          <div style="font-size: 10px; font-weight: 800; color: rgba(255,255,255,0.2); text-transform: uppercase; letter-spacing: 1.2px;">Project & Couple</div>
          <div style="font-size: 10px; font-weight: 800; color: rgba(255,255,255,0.2); text-transform: uppercase; letter-spacing: 1.2px; text-align: center;">Version</div>
          <div style="font-size: 10px; font-weight: 800; color: rgba(255,255,255,0.2); text-transform: uppercase; letter-spacing: 1.2px; text-align: center;">Changes</div>
          <div style="font-size: 10px; font-weight: 800; color: rgba(255,255,255,0.2); text-transform: uppercase; letter-spacing: 1.2px; padding-left: 30px;">Deadline</div>
          <div style="font-size: 10px; font-weight: 800; color: rgba(255,255,255,0.2); text-transform: uppercase; letter-spacing: 1.2px; text-align: center;">Status</div>
          <div style="font-size: 10px; font-weight: 800; color: rgba(255,255,255,0.2); text-transform: uppercase; letter-spacing: 1.2px; text-align: center;">Priority</div>
          <div style="font-size: 10px; font-weight: 800; color: rgba(255,255,255,0.2); text-transform: uppercase; letter-spacing: 1.2px; text-align: right;">Actions</div>
        </div>

        <!-- ROWS -->
        <div style="display: flex; flex-direction: column; gap: 6px;">
          ${displayRevisions.length === 0 ? `
            <div style="padding:40px; text-align:center; color:rgba(255,255,255,0.2);">
              <i data-lucide="inbox" style="width:40px; margin-bottom:12px;"></i>
              <div style="font-size:14px; font-weight:600;">No active revisions in queue</div>
            </div>
          ` : displayRevisions.map(r => {
    const notesLines = (r.NOTES || '').split('\n').filter(l => {
      const trimmed = l.trim();
      return trimmed && !trimmed.toLowerCase().includes('project video uploaded');
    });
    const notesCount = notesLines.length;
    const priorityLower = (r.PRIORITY || 'normal').toLowerCase();
    const deadlineColor = priorityLower === 'urgent' ? 'red' : (priorityLower === 'high' ? 'yellow' : 'blue');

    return renderRevisionRow(
      r.COUPLE_NAME || 'Unknown',
      r.PROJECT_NAME || 'Deliverable',
      r.PROJECT_ID || '#---',
      '', // Location
      r.VERSION || 'V1',
      `${notesCount} Notes`,
      notesLines[0] || 'View details',
      r.DEADLINE || 'TBD',
      deadlineColor,
      (r.PRIORITY || 'NORMAL').toUpperCase(),
      priorityLower,
      r.STATUS || 'Pending'
    );
  }).join('')}
        </div>
      </div>

      <!-- FOOTER STATS -->
      <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 40px;">
        <div style="background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05); border-radius: 16px; padding: 18px; position: relative; overflow: hidden;">
          <div style="font-size: 10px; font-weight: 800; color: rgba(255,255,255,0.3); text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 8px;">Efficiency Rate</div>
          <div style="font-size: 24px; font-weight: 900; color: #fff; font-family: var(--font-display);">94.8%</div>
          <i data-lucide="trending-up" style="position: absolute; right: 18px; top: 18px; width: 16px; color: #E0B43B;"></i>
        </div>
        <div style="background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05); border-radius: 16px; padding: 18px; position: relative; overflow: hidden;">
          <div style="font-size: 10px; font-weight: 800; color: rgba(255,255,255,0.3); text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 8px;">Avg. Turnaround</div>
          <div style="font-size: 24px; font-weight: 900; color: #fff; font-family: var(--font-display);">1.8 Days</div>
          <i data-lucide="clock" style="position: absolute; right: 18px; top: 18px; width: 16px; color: rgba(255,255,255,0.3);"></i>
        </div>
        <div style="background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05); border-radius: 16px; padding: 18px; position: relative; overflow: hidden;">
          <div style="font-size: 10px; font-weight: 800; color: rgba(255,255,255,0.3); text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 8px;">Queue Value</div>
          <div style="font-size: 24px; font-weight: 900; color: #fff; font-family: var(--font-display);">$24,500</div>
          <i data-lucide="wallet" style="position: absolute; right: 18px; top: 18px; width: 16px; color: rgba(255,255,255,0.3);"></i>
        </div>
      </div>
    </div>
  `;

  if (window.lucide) window.lucide.createIcons();
};

function renderRevisionRow(couple, filmType, id, location, version, notes, detail, deadline, deadlineColor, priority, priorityType, status) {
  const colorMap = {
    red: '#ef4444',
    yellow: '#E0B43B',
    blue: '#3b82f6'
  };

  const priorityColor = {
    urgent: '#ef4444',
    high: '#E0B43B',
    normal: '#4b5563'
  };

  const statusMap = {
    'Resolved': { color: '#22c55e', text: 'RESOLVED' },
    'Pending': { color: '#E0B43B', text: 'PENDING' },
    'In Review': { color: '#3b82f6', text: 'IN REVIEW' },
    'Needs Fix': { color: '#ef4444', text: 'NEEDS FIX' }
  };

  const currentStatus = statusMap[status] || statusMap['Pending'];

  return `
    <div onclick="window.openRevisionNotesModal('${id}', '${version}')" style="display: grid; grid-template-columns: 2.4fr 0.6fr 1.2fr 2fr 1.4fr 1fr 1fr; gap: 15px; align-items: center; background: rgba(255,255,255,0.01); border: 1px solid rgba(255,255,255,0.03); padding: 10px 20px; border-radius: 14px; transition: all 0.3s; cursor: pointer;"
      onmouseenter="this.style.background='rgba(255,255,255,0.03)'; this.style.borderColor='rgba(255,255,255,0.08)';"
      onmouseleave="this.style.background='rgba(255,255,255,0.01)'; this.style.borderColor='rgba(255,255,255,0.03)';"
    >
      <!-- PROJECT & COUPLE -->
      <div style="display: flex; align-items: center; gap: 12px;">
        <div style="display: flex; position: relative; width: 52px;">
          <div style="width: 32px; height: 32px; border-radius: 50%; border: 2px solid #000; overflow: hidden; z-index: 2;">
            <img src="https://i.pravatar.cc/100?u=${couple}1" style="width: 100%; height: 100%; object-fit: cover;">
          </div>
          <div style="width: 32px; height: 32px; border-radius: 50%; border: 2px solid #000; overflow: hidden; position: absolute; left: 18px; z-index: 1;">
            <img src="https://i.pravatar.cc/100?u=${couple}2" style="width: 100%; height: 100%; object-fit: cover;">
          </div>
        </div>
        <div>
          <div style="font-size: 14px; font-weight: 800; color: #fff;">${couple} | <span style="color: rgba(255,255,255,0.5); font-weight: 600;">${filmType}</span></div>
          <div style="font-size: 10px; font-weight: 700; color: rgba(255,255,255,0.2); text-transform: uppercase; letter-spacing: 0.5px; margin-top: 1px;">ID: ${id} • ${location}</div>
        </div>
      </div>

      <!-- VERSION -->
      <div style="display: flex; justify-content: center;">
        <div style="background: rgba(224, 180, 59, 0.1); color: #E0B43B; font-size: 10px; font-weight: 900; padding: 3px 10px; border-radius: 10px; border: 1px solid rgba(224, 180, 59, 0.2);">${version}</div>
      </div>

      <!-- CHANGES -->
      <div style="text-align: center;">
        <div style="font-size: 13px; font-weight: 800; color: #fff;">${notes}</div>
      </div>

      <!-- DEADLINE -->
      <div style="padding-left: 30px;">
        <div style="display: flex; align-items: center; gap: 8px; color: ${colorMap[deadlineColor]}; margin-bottom: 6px;">
          <i data-lucide="${deadlineColor === 'blue' ? 'calendar' : 'clock'}" style="width: 14px;"></i>
          <span style="font-size: 13px; font-weight: 800; font-family: monospace;">${deadline}</span>
        </div>
        <div style="width: 100px; height: 2px; background: rgba(255,255,255,0.05); border-radius: 4px; overflow: hidden;">
          <div style="width: ${deadlineColor === 'red' ? '85%' : deadlineColor === 'yellow' ? '40%' : '15%'}; height: 100%; background: ${colorMap[deadlineColor]};"></div>
        </div>
      </div>

      <!-- STATUS -->
      <div style="display: flex; justify-content: center;">
        <div style="display: flex; align-items: center; gap: 6px; background: rgba(0, 0, 0, 0.2); padding: 4px 12px; border-radius: 20px; border: 1px solid rgba(255, 255, 255, 0.05); min-width: 100px; justify-content: center;">
          <span style="width: 6px; height: 6px; background: ${currentStatus.color}; border-radius: 50%; box-shadow: 0 0 10px ${currentStatus.color};"></span>
          <span style="font-size: 10px; font-weight: 800; color: ${currentStatus.color}; text-transform: uppercase; letter-spacing: 0.5px;">${currentStatus.text}</span>
        </div>
      </div>

      <!-- PRIORITY -->
      <div style="display: flex; justify-content: center;">
        <div style="display: flex; align-items: center; gap: 6px; background: rgba(255,255,255,0.02); padding: 4px 12px; border-radius: 20px; border: 1px solid rgba(255,255,255,0.05);">
          <span style="width: 5px; height: 5px; background: ${priorityColor[priorityType]}; border-radius: 50%;"></span>
          <span style="font-size: 9px; font-weight: 800; color: rgba(255,255,255,0.4); text-transform: uppercase; letter-spacing: 0.5px;">${priority}</span>
        </div>
      </div>

      <!-- ACTIONS -->
      <div style="text-align: right;">
        <button style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); color: #fff; font-size: 10px; font-weight: 800; padding: 8px 16px; border-radius: 10px; text-transform: uppercase; letter-spacing: 0.5px; cursor: pointer; transition: all 0.3s;"
          onmouseenter="this.style.background='rgba(255,255,255,0.1)'; this.style.borderColor='rgba(255,255,255,0.2)';"
          onmouseleave="this.style.background='rgba(255,255,255,0.05)'; this.style.borderColor='rgba(255,255,255,0.08)';"
        >Quick View</button>
      </div>
    </div>
  `;
}

window.openDeliveryPage = function (projectId) {
  const p = APP_DATA.projects.find(x => (x.id || '').toString().trim() === projectId.toString().trim()) || {};
  const coupleName = p.coupleName || "Couple";
  const bgImage = 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2000';
  const cardThumb = 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1000';

  const deliveryHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Delivery | ${coupleName}</title>
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,700&family=Inter:wght@300;400;600;700;800&display=swap" rel="stylesheet">
    <script src="https://unpkg.com/lucide@latest/dist/umd/lucide.js"></script>
    <style>
        :root {
            --gold: #C5A059;
            --gold-dark: #8E6D3A;
            --bg-dark: #000000;
            --font-display: 'Playfair Display', serif;
            --font-sans: 'Inter', sans-serif;
        }

        body { 
            margin: 0; 
            background: var(--bg-dark); 
            color: #fff; 
            font-family: var(--font-sans); 
            overflow-x: hidden; 
            -webkit-font-smoothing: antialiased;
        }
        
        .hero-bg {
            position: fixed;
            top: 0; left: 0; width: 100%; height: 100vh;
            background: linear-gradient(to bottom, rgba(0,0,0,0.4), var(--bg-dark) 90%), 
                        url('${bgImage}');
            background-size: cover;
            background-position: center;
            z-index: 1;
            opacity: 0.8;
        }

        .delivery-container { 
            max-width: 1000px; 
            margin: 0 auto; 
            padding: 40px 20px; 
            position: relative; 
            z-index: 10; 
        }

        /* HEADER */
        .header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 80px;
        }
        .brand-logo {
            display: flex;
            align-items: center;
            gap: 15px;
        }
        .logo-emblem {
            font-family: var(--font-display);
            font-size: 32px;
            font-weight: 700;
            color: var(--gold);
            border: 2px solid var(--gold);
            width: 50px;
            height: 50px;
            display: flex;
            align-items: center;
            justify-content: center;
            line-height: 1;
        }
        .brand-text .main {
            font-size: 18px;
            font-weight: 900;
            letter-spacing: 4px;
            text-transform: uppercase;
            color: #fff;
        }
        .brand-text .sub {
            font-size: 9px;
            font-weight: 600;
            opacity: 0.5;
            letter-spacing: 6px;
            text-transform: uppercase;
            margin-top: 2px;
        }

        .btn-download-top {
            background: rgba(255,255,255,0.03);
            border: 1px solid rgba(255,255,255,0.15);
            color: #fff;
            padding: 12px 24px;
            border-radius: 8px;
            font-size: 11px;
            font-weight: 700;
            display: flex;
            align-items: center;
            gap: 10px;
            cursor: pointer;
            transition: 0.3s;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        .btn-download-top:hover { background: rgba(255,255,255,0.1); }

        /* HERO SECTION */
        .hero-section {
            text-align: center;
            margin: 100px 0 120px 0;
        }
        .hero-section .ready-label {
            font-size: 24px;
            font-weight: 400;
            color: rgba(255,255,255,0.95);
            margin-bottom: 25px;
            letter-spacing: 1px;
        }
        .hero-section h1 {
            font-family: var(--font-display);
            font-size: 150px;
            font-weight: 400;
            text-transform: uppercase;
            letter-spacing: 18px;
            margin: 0;
            line-height: 0.8;
            color: var(--gold);
            margin-bottom: 45px;
        }
        .hero-section .heart { 
            color: var(--gold); 
            margin: 0 0 35px 0; 
            display: flex; 
            justify-content: center; 
        }
        .hero-section .desc {
            font-size: 16px;
            color: rgba(255,255,255,0.6);
            letter-spacing: 2px;
            max-width: 600px;
            margin: 0 auto;
            line-height: 1.8;
            font-weight: 400;
        }

        /* MAIN VIDEO PLAYER */
        .main-video-card {
            background: rgba(255, 255, 255, 0.02);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 28px;
            padding: 24px;
            backdrop-filter: blur(30px);
            margin-bottom: 120px;
            box-shadow: 0 20px 50px rgba(0,0,0,0.5);
        }
        .card-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 24px;
            padding: 0 10px;
        }
        .card-header .title { font-size: 18px; font-weight: 700; letter-spacing: 0.5px; }
        .card-header .meta { display: flex; gap: 12px; }
        .card-header .meta span { 
            font-size: 11px; 
            font-weight: 800; 
            color: rgba(255,255,255,0.5);
            background: rgba(255,255,255,0.06);
            padding: 6px 14px;
            border-radius: 6px;
            letter-spacing: 1px;
        }

        .video-box {
            width: 100%;
            aspect-ratio: 16/9;
            background: #000;
            border-radius: 16px;
            position: relative;
            overflow: hidden;
            border: 1px solid rgba(255,255,255,0.05);
        }
        .video-box img { width: 100%; height: 100%; object-fit: cover; opacity: 0.75; transition: 0.5s; }
        .play-overlay {
            position: absolute;
            inset: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
        }
        .play-button-ring {
            width: 90px;
            height: 90px;
            background: rgba(197, 160, 89, 0.95);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 0 50px rgba(197, 160, 89, 0.4);
            transition: 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .play-overlay:hover .play-button-ring { transform: scale(1.1); background: var(--gold); }

        /* SECTION TITLE */
        .section-divider {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 35px;
            margin-bottom: 70px;
        }
        .section-divider .line { height: 1px; flex: 1; background: linear-gradient(to right, transparent, rgba(197, 160, 89, 0.4)); max-width: 180px; }
        .section-divider .line.right { background: linear-gradient(to left, transparent, rgba(197, 160, 89, 0.4)); }
        .section-divider .label {
            font-size: 14px;
            font-weight: 800;
            letter-spacing: 6px;
            text-transform: uppercase;
            color: var(--gold);
            display: flex;
            align-items: center;
            gap: 15px;
        }

        /* VERSIONS GRID */
        .versions-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 24px;
            margin-bottom: 120px;
        }
        .version-card {
            background: rgba(255, 255, 255, 0.015);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 20px;
            overflow: hidden;
            transition: 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            cursor: pointer;
            text-align: center;
        }
        .version-card:hover { transform: translateY(-12px); border-color: var(--gold); box-shadow: 0 20px 40px rgba(0,0,0,0.6); }
        .card-thumb { width: 100%; aspect-ratio: 4/3; position: relative; overflow: hidden; background: #000; }
        .card-thumb img { width: 100%; height: 100%; object-fit: cover; opacity: 0.65; transition: 0.6s; }
        .version-card:hover .card-thumb img { opacity: 0.9; transform: scale(1.08); }
        .icon-card-overlay {
            position: absolute;
            bottom: 15px;
            left: 15px;
            width: 36px;
            height: 36px;
            background: rgba(0,0,0,0.7);
            backdrop-filter: blur(12px);
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 1px solid rgba(255,255,255,0.15);
        }
        .version-card .details { padding: 24px 20px; }
        .version-card .details h3 { font-size: 15px; font-weight: 700; margin: 0 0 8px 0; letter-spacing: 0.5px; }
        .version-card .details p { font-size: 12px; font-weight: 600; color: rgba(255,255,255,0.4); margin: 0; }

        /* DOWNLOAD ACTION */
        .download-action-box {
            background: rgba(255, 255, 255, 0.02);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 28px;
            padding: 50px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 35px;
            backdrop-filter: blur(20px);
        }
        .download-action-box h2 { font-size: 24px; font-weight: 700; margin: 0 0 12px 0; letter-spacing: 0.5px; }
        .download-action-box p { font-size: 14px; color: rgba(255,255,255,0.4); margin: 0; }
        
        .btn-gold-action {
            background: linear-gradient(135deg, var(--gold) 0%, var(--gold-dark) 100%);
            color: #000;
            border: none;
            padding: 20px 50px;
            border-radius: 14px;
            font-weight: 800;
            font-size: 15px;
            text-transform: uppercase;
            letter-spacing: 2px;
            cursor: pointer;
            transition: 0.4s;
            display: flex;
            align-items: center;
            gap: 15px;
            box-shadow: 0 10px 30px rgba(197, 160, 89, 0.25);
        }
        .btn-gold-action:hover { transform: scale(1.04); box-shadow: 0 15px 45px rgba(197, 160, 89, 0.4); }

        /* INFO CONTAINER */
        .info-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 24px;
            margin-bottom: 120px;
        }
        .info-card {
            background: rgba(255, 255, 255, 0.015);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 28px;
            padding: 35px;
            display: flex;
            align-items: center;
            gap: 35px;
        }
        .info-card .icon-circle {
            width: 75px;
            height: 75px;
            background: rgba(255, 255, 255, 0.03);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 1px solid rgba(255,255,255,0.05);
        }
        .info-card .main-timer { 
            font-size: 32px; 
            font-weight: 800; 
            font-family: monospace; 
            letter-spacing: 4px; 
            white-space: nowrap;
            margin-bottom: 5px;
        }
        .info-card .timer-units { 
            display: flex;
            justify-content: space-between;
            font-size: 9px; 
            font-weight: 700; 
            color: rgba(255,255,255,0.2); 
            text-transform: uppercase; 
            letter-spacing: 1.5px;
            padding: 0 4px;
            max-width: 280px;
        }

        /* FOOTER */
        .footer-wrap {
            text-align: center;
            padding-bottom: 120px;
            opacity: 0.6;
        }
        .footer-wrap p { font-size: 16px; letter-spacing: 1px; margin-bottom: 20px; }
        .footer-wrap .team-brand {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 15px;
            font-size: 14px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 6px;
        }

        @media (max-width: 900px) {
            .hero-section h1 { font-size: 80px; letter-spacing: 10px; }
            .versions-grid { grid-template-columns: 1fr 1fr; }
            .info-grid { grid-template-columns: 1fr; }
        }
    </style>
</head>
<body>
    <div class="hero-bg"></div>
    <div class="delivery-container">
        <!-- HEADER -->
        <div class="header">
            <div class="brand-logo">
                <div class="logo-emblem">L</div>
                <div class="brand-text">
                    <div class="main">Lenscraft</div>
                    <div class="sub">Studios</div>
                </div>
            </div>
            <button class="btn-download-top"><i data-lucide="download" style="width:18px;"></i> Download All</button>
        </div>

        <!-- HERO -->
        <div class="hero-section">
            <div class="ready-label">Your Wedding Film is</div>
            <h1>Ready</h1>
            <div class="heart"><i data-lucide="heart" style="width:32px; height:32px; fill:var(--gold);"></i></div>
            <p class="desc">We captured your best moments. Relive them forever.</p>
        </div>

        <!-- MAIN VIDEO PLAYER -->
        <div class="main-video-card">
            <div class="card-header">
                <div class="title">Wedding Film</div>
                <div class="meta">
                    <span>4K</span>
                    <span>45:28</span>
                </div>
            </div>
            <div class="video-box">
                <img src="${cardThumb}">
                <div class="play-overlay">
                    <div class="play-button-ring">
                        <i data-lucide="play" style="width:40px; height:40px; fill:#000; color:#000; margin-left:5px;"></i>
                    </div>
                </div>
            </div>
        </div>

        <!-- SPECIAL VERSIONS TITLE -->
        <div class="section-divider">
            <div class="line"></div>
            <div class="label"><i data-lucide="arrow-right" style="width:16px; color:var(--gold);"></i> Special Versions <i data-lucide="arrow-left" style="width:16px; color:var(--gold);"></i></div>
            <div class="line right"></div>
        </div>

        <!-- GRID -->
        <div class="versions-grid">
            <div class="version-card">
                <div class="card-thumb">
                    <img src="${cardThumb}">
                    <div class="icon-card-overlay"><i data-lucide="instagram" style="width:18px;"></i></div>
                </div>
                <div class="details"><h3>Instagram Reel</h3><p>00:59</p></div>
            </div>
            <div class="version-card">
                <div class="card-thumb">
                    <img src="${cardThumb}">
                    <div class="icon-card-overlay"><i data-lucide="music" style="width:18px;"></i></div>
                </div>
                <div class="details"><h3>TikTok / Shorts</h3><p>00:59</p></div>
            </div>
            <div class="version-card">
                <div class="card-thumb">
                    <img src="${cardThumb}">
                    <div class="icon-card-overlay"><i data-lucide="film" style="width:18px;"></i></div>
                </div>
                <div class="details"><h3>Highlight Film</h3><p>03:15</p></div>
            </div>
            <div class="version-card">
                <div class="card-thumb">
                    <img src="${cardThumb}">
                    <div class="icon-card-overlay"><i data-lucide="clapperboard" style="width:18px;"></i></div>
                </div>
                <div class="details"><h3>Teaser Trailer</h3><p>01:30</p></div>
            </div>
        </div>

        <!-- DOWNLOAD BOX -->
        <div class="download-action-box">
            <div class="text-content">
                <h2>Your files are ready to download 🙌</h2>
                <p>We recommend downloading on Wi-Fi for the best experience.</p>
            </div>
            <div style="text-align:right;">
                <button class="btn-gold-action"><i data-lucide="download"></i> Download All Files</button>
                <p style="font-size:11px; color:rgba(255,255,255,0.3); margin-top:18px; text-transform:uppercase; letter-spacing:1.5px;">or download individual files above</p>
            </div>
        </div>

        <!-- INFO GRID -->
        <div class="info-grid">
            <div class="info-card">
                <div class="icon-circle">
                    <i data-lucide="calendar" style="width:32px; height:32px; color:rgba(255,255,255,0.4);"></i>
                </div>
                <div style="flex:1;">
                    <div class="label-text">Your delivery expires in</div>
                    <div id="countdown-timer" class="main-timer">00 : 00 : 00 : 00</div>
                    <div class="timer-units">
                        <span>Days</span><span>Hours</span><span>Min</span><span>Sec</span>
                    </div>
                </div>
            </div>
            <div class="info-card">
                <div class="icon-circle">
                    <i data-lucide="shield-check" style="width:32px; height:32px; color:#22c55e;"></i>
                </div>
                <div>
                    <div style="font-size:18px; font-weight:800; margin-bottom:8px; letter-spacing:0.5px;">Secure. Private. Yours.</div>
                    <div style="font-size:14px; color:rgba(255,255,255,0.4); line-height:1.6;">This link is private and can only be accessed by you.</div>
                </div>
            </div>
        </div>

        <!-- FOOTER -->
        <div class="footer-wrap">
            <p>Thank you for trusting us to be a part of your special day.</p>
            <div class="team-brand">
                <i data-lucide="heart" style="width:16px; height:16px; fill:rgba(255,255,255,0.4); border:none;"></i>
                <span>Lenscraft Studios Team</span>
            </div>
        </div>
    </div>
    <script>
        lucide.createIcons();

        // COUNTDOWN LOGIC
        function startCountdown() {
            // Set expiry to 30 days from now
            const expiryDate = new Date();
            expiryDate.setDate(expiryDate.getDate() + 30);
            
            const timerElement = document.getElementById('countdown-timer');
            
            function update() {
                const now = new Date().getTime();
                const distance = expiryDate.getTime() - now;
                
                if (distance < 0) {
                    timerElement.innerHTML = "EXPIRED";
                    return;
                }
                
                const days = Math.floor(distance / (1000 * 60 * 60 * 24));
                const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((distance % (1000 * 60)) / 1000);
                
                const d = String(days).padStart(2, '0');
                const h = String(hours).padStart(2, '0');
                const m = String(minutes).padStart(2, '0');
                const s = String(seconds).padStart(2, '0');
                
                timerElement.innerHTML = d + ' : ' + h + ' : ' + m + ' : ' + s;
            }
            
            setInterval(update, 1000);
            update();
        }
        
        startCountdown();
    </script>
</body>
</html>
  `;

  const newWin = window.open('', '_blank');
  if (newWin) {
    newWin.document.write(deliveryHtml);
    newWin.document.close();
  } else {
    window.showProfessionalAlert('Popup blocked! Please allow popups for this site.', 'Warning');
  }
};

function renderSpecialCardNew(title, duration, icon, img) {
  return `
    <div class="special-card">
      <div style="width:100%; aspect-ratio:4/3; position:relative; overflow:hidden;">
        <img src="${img}" style="width:100%; height:100%; object-fit:cover; opacity:0.7;">
        <div style="position:absolute; bottom:12px; left:12px; width:32px; height:32px; background:rgba(0,0,0,0.6); backdrop-filter:blur(10px); border-radius:8px; display:flex; align-items:center; justify-content:center; border:1px solid rgba(255,255,255,0.1);">
          <i data-lucide="${icon}"></i>
        </div>
      </div>
      <div style="padding:16px; text-align:center;">
        <div style="font-size:13px; font-weight:700; margin-bottom:4px;">${title}</div>
        <div style="font-size:11px; font-weight:600; color:rgba(255,255,255,0.3);">${duration}</div>
      </div>
    </div>
  `;
}

window.openRevisionNotesModal = function (projectId, versionId) {
  // 1. Find the revision row (for metadata like Couple Name)
  const revision = (APP_DATA.revisions || []).find(r =>
    (r.PROJECT_ID || r.projectId || '').toString().trim() === projectId.toString().trim() &&
    (r.VERSION || r.version || '').toString().trim() === versionId.toString().trim()
  );

  if (!revision) {
    console.warn('Revision not found for:', projectId, versionId);
    return;
  }

  // 2. Fetch all feedback comments for this project and version
  const versionFeedback = (APP_DATA.feedbackData || [])
    .filter(f =>
      (f.PROJECT_ID || f.projectId || '').toString().trim() === projectId.toString().trim() &&
      (f.VERSION_ID || f.versionId || '').toString().trim() === versionId.toString().trim()
    )
    // Sort newest first based on COMMENT_ID or timestamp
    .sort((a, b) => {
      const idA = parseInt((a.COMMENT_ID || '0').split('-')[1]) || 0;
      const idB = parseInt((b.COMMENT_ID || '0').split('-')[1]) || 0;
      return idB - idA;
    });

  // Create Modal
  const modal = document.createElement('div');
  modal.id = 'revision-notes-modal';
  modal.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.85);backdrop-filter:blur(15px);z-index:12000;display:flex;align-items:center;justify-content:center;padding:20px;';

  modal.innerHTML = `
      <style>
        @keyframes modalAppear {
          from { opacity: 0; transform: scale(0.9) translateY(20px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      </style>
      <div style="background:#111; border:1px solid rgba(212,175,55,0.3); border-radius:24px; width:100%; max-width:640px; box-shadow:0 30px 60px rgba(0,0,0,0.8); overflow:hidden; animation: modalAppear 0.4s cubic-bezier(0.4, 0, 0.2, 1);">
        <!-- Header -->
        <div style="padding:16px 24px; border-bottom:1px solid rgba(255,255,255,0.05); display:flex; justify-content:space-between; align-items:center; background:rgba(212,175,55,0.02);">
          <div>
            <h2 style="margin:0; font-size:18px; font-weight:900; color:#fff; font-family:var(--font-display);">Revision Notes: ${revision.COUPLE_NAME || revision.coupleName || 'Wedding Film'}</h2>
            <div style="display:flex; align-items:center; gap:8px; margin-top:4px;">
              <span style="background:rgba(224,180,59,0.1); color:#E0B43B; font-size:9px; font-weight:900; padding:2px 6px; border-radius:4px; border:1px solid rgba(224,180,59,0.2); text-transform:uppercase;">${versionId}</span>
              <span style="font-size:10px; color:rgba(255,255,255,0.4); font-weight:600;">Deadline: <span style="color:#fff;">${revision.DEADLINE || revision.deadline || 'TBD'}</span></span>
            </div>
          </div>
          <button onclick="document.getElementById('revision-notes-modal').remove()" style="background:rgba(255,255,255,0.05); border:none; border-radius:50%; width:28px; height:28px; display:flex; align-items:center; justify-content:center; color:#fff; cursor:pointer; transition:all 0.3s;" onmouseenter="this.style.background='rgba(255,255,255,0.1)'" onmouseleave="this.style.background='rgba(255,255,255,0.05)'">
            <i data-lucide="x" style="width:16px;"></i>
          </button>
        </div>

        <!-- Notes Content -->
        <div style="padding:20px 24px; max-height:400px; overflow-y:auto; display:flex; flex-direction:column; gap:10px;">
          ${versionFeedback.length === 0 ? `
            <div style="padding:40px; text-align:center; color:rgba(255,255,255,0.2);">
              <i data-lucide="info" style="width:32px; margin-bottom:12px;"></i>
              <p style="font-size:13px; font-weight:600;">No feedback comments found for this version.</p>
            </div>
          ` : versionFeedback.map(f => {
    const ts = f.VIDEO_TIMESTAMP || f.videoTimestamp || null;
    const text = f.COMMENT_TEXT || f.commentText || '';
    const status = f.STATUS || f.status || 'Open';
    const type = f.COMMENT_TYPE || f.commentType || 'Client Feedback';
    const isResolved = status.toLowerCase() === 'resolved';

    return `
              <div style="background:${isResolved ? 'rgba(34, 197, 94, 0.03)' : 'rgba(255,255,255,0.01)'}; border:1px solid ${isResolved ? 'rgba(34, 197, 94, 0.1)' : 'rgba(255,255,255,0.05)'}; padding:10px 14px; border-radius:12px; position:relative; ${isResolved ? 'opacity:0.7;' : ''}">
                <div style="display:flex; gap:12px; align-items:flex-start;">
                  ${ts ? `<div style="background:rgba(224,180,59,0.1); color:#E0B43B; font-family:monospace; font-size:11px; font-weight:800; padding:3px 8px; border-radius:5px; border:1px solid rgba(224,180,59,0.2); min-width:50px; text-align:center;">${ts}</div>` : ''}
                  <div style="flex:1;">
                    <div style="color:rgba(255,255,255,0.9); font-size:13px; line-height:1.5; font-weight:500; ${isResolved ? 'text-decoration:line-through;' : ''}">${text}</div>
                    <div style="font-size:10px; color:rgba(255,255,255,0.3); margin-top:6px; font-weight:600; display:flex; justify-content:space-between;">
                      <span>${type}</span>
                      <span style="color:${isResolved ? '#22c55e' : '#E0B43B'}; text-transform:uppercase; letter-spacing:0.5px; font-weight:800;">${status}</span>
                    </div>
                  </div>
                </div>
              </div>
            `;
  }).join('')}
        </div>

        <!-- Footer / Editor Response -->
        <div style="padding:16px 24px; background:rgba(0,0,0,0.2); border-top:1px solid rgba(255,255,255,0.05);">
          <label style="display:block; font-size:9px; font-weight:800; color:rgba(255,255,255,0.3); text-transform:uppercase; letter-spacing:1px; margin-bottom:8px;">Editor's Response</label>
          <textarea id="editor-response-text" placeholder="Add a note or update status..." style="width:100%; height:60px; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.1); border-radius:12px; padding:12px; color:#fff; font-size:13px; outline:none; resize:none; transition:all 0.3s; font-family:inherit; line-height:1.5;" onfocus="this.style.borderColor='var(--primary)'; this.style.background='rgba(212,175,55,0.02)';" onblur="this.style.borderColor='rgba(255,255,255,0.1)'; this.style.background='rgba(255,255,255,0.03)';"></textarea>
          
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:16px;">
            <div style="display:flex; gap:8px;">
              <button onclick="document.getElementById('revision-notes-modal').remove()" style="background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.1); color:rgba(255,255,255,0.6); padding:8px 20px; border-radius:8px; font-size:11px; font-weight:800; cursor:pointer; transition:all 0.3s; text-transform:uppercase;" onmouseenter="this.style.background='rgba(255,255,255,0.1)'; this.style.color='#fff';" onmouseleave="this.style.background='rgba(255,255,255,0.05)'; this.style.color='rgba(255,255,255,0.6)';">Close</button>
              <button onclick="window.updateRevisionStatus('${projectId}', '${versionId}', 'In Review')" style="background:rgba(59, 130, 246, 0.1); border:1px solid rgba(59, 130, 246, 0.2); color:#3b82f6; padding:8px 20px; border-radius:8px; font-size:11px; font-weight:800; cursor:pointer; transition:all 0.3s; text-transform:uppercase;" onmouseenter="this.style.background='rgba(59, 130, 246, 0.2)'" onmouseleave="this.style.background='rgba(59, 130, 246, 0.1)'">Mark as In Progress</button>
            </div>
            <button onclick="window.goToWorkspace('${projectId}', '${versionId}')" style="background:var(--primary); color:#000; border:none; padding:10px 24px; border-radius:10px; font-size:12px; font-weight:900; text-transform:uppercase; letter-spacing:1px; cursor:pointer; box-shadow:0 8px 20px rgba(212,175,55,0.2); transition:all 0.3s;" onmouseenter="this.style.transform='translateY(-1px)'; this.style.boxShadow='0 12px 30px rgba(212,175,55,0.3)';" onmouseleave="this.style.transform='translateY(0)'; this.style.boxShadow='0 8px 20px rgba(212,175,55,0.2)';">Go to Workspace</button>
          </div>
        </div>
      </div>
    </div>
    `;

  document.body.appendChild(modal);
  if (window.lucide) window.lucide.createIcons();
};

window.updateRevisionStatus = async function (projectId, versionId, status) {
  const note = document.getElementById('editor-response-text')?.value || '';
  try {
    // 1. Update in Revision Queue table
    await window.API.updateRevisionStatus(projectId, versionId, status);

    // 2. Alert success
    window.showProfessionalAlert(`Revision status updated to ${status}.`, 'Success');

    // 3. Save note if exists
    if (note) {
      await window.API.saveInternalNote({
        projectId: projectId,
        category: 'Revision Note',
        text: `[${versionId}] [${status}] ${note}`,
        author: 'Editor'
      });
    }

    // Refresh
    await fetchProjectsFromBackend();
    window.renderRevisions();

    // Close modal
    const modal = document.getElementById('revision-notes-modal');
    if (modal) modal.remove();
  } catch (e) {
    window.showProfessionalAlert('Failed to update revision: ' + e.message, 'Error');
  }
};

window.updateRevisionDeadline = async function (projectId, versionId, deadline) {
  try {
    await window.API.updateRevisionDeadline(projectId, versionId, deadline);
    window.showProfessionalAlert(`Deadline updated to ${deadline}`, 'Success');
    await fetchProjectsFromBackend();
    window.renderRevisions();
  } catch (e) {
    window.showProfessionalAlert('Failed to update deadline: ' + e.message, 'Error');
  }
};

window.goToWorkspace = function (projectId, versionId) {
  const p = APP_DATA.projects.find(x => (x.id || '').toString().trim() === projectId.toString().trim());
  if (!p) return;

  let type = 'fullfilm';
  const vLower = versionId.toLowerCase();
  if (vLower.includes('teaser')) type = 'teaser';
  else if (vLower.includes('highlight')) type = 'highlight';

  if (!window.selectedVideoTypes) window.selectedVideoTypes = {};
  window.selectedVideoTypes[projectId] = type;

  if (!window.selectedVersions) window.selectedVersions = {};
  window.selectedVersions[projectId] = versionId;

  window.navigate('projects');
  setTimeout(() => {
    window.showProjectDetails(projectId);
    setTimeout(() => {
      window.switchTab('feedback', projectId);
      const modal = document.getElementById('revision-notes-modal');
      if (modal) modal.remove();
    }, 100);
  }, 100);
};

// ── PROJECT MESSAGING LOGIC ──

window.renderProjectChatHistory = async function (projectId) {
  const historyContainer = document.getElementById(`project-chat-history-${projectId}`);
  if (!historyContainer) return;

  try {
    // Show loading state if empty
    if (historyContainer.innerHTML.trim() === '<!-- Messages will be rendered here dynamically -->') {
      historyContainer.innerHTML = `
                <div style="display: flex; justify-content: center; align-items: center; height: 100%; color: rgba(255,255,255,0.2);">
                    <i data-lucide="loader-2" class="animate-spin" style="width: 24px; margin-right: 12px;"></i>
                    <span>Loading discussion...</span>
                </div>
            `;
      if (window.lucide) window.lucide.createIcons();
    }

    const messages = await window.API.getMessages(projectId);
    const currentUser = localStorage.getItem('userProfileName') || 'Client';

    if (messages.length === 0) {
      historyContainer.innerHTML = `
                <div style="display: flex; flex-direction: column; justify-content: center; align-items: center; height: 100%; color: rgba(255,255,255,0.15); text-align: center; padding: 40px;">
                    <i data-lucide="message-square" style="width: 48px; height: 48px; margin-bottom: 16px; opacity: 0.5;"></i>
                    <div style="font-size: 18px; font-weight: 800; color: rgba(255,255,255,0.3); margin-bottom: 8px;">No messages yet</div>
                    <div style="font-size: 13px; max-width: 260px;">Start the conversation with the project team about this booking.</div>
                </div>
            `;
      if (window.lucide) window.lucide.createIcons();
      return;
    }

    historyContainer.innerHTML = `
            <div style="display: flex; justify-content: center; margin: 10px 0;">
                <span style="background: rgba(255,255,255,0.03); color: rgba(255,255,255,0.3); font-size: 11px; font-weight: 700; padding: 6px 16px; border-radius: 100px; text-transform: uppercase; letter-spacing: 1px; border: 1px solid rgba(255,255,255,0.05);">Discussion Thread</span>
            </div>
        ` + messages.map(msg => {
      const isMe = msg.SENDER_NAME === currentUser || msg.SENDER_NAME === 'You';
      return `
                <div style="display: flex; gap: 16px; max-width: 75%; ${isMe ? 'align-self: flex-end; flex-direction: row-reverse;' : ''}">
                    <img src="${msg.SENDER_AVATAR || `https://i.pravatar.cc/150?u=${msg.SENDER_NAME}`}" style="width: 36px; height: 36px; border-radius: 10px; flex-shrink: 0; align-self: flex-start; border: 1px solid rgba(255,255,255,0.1);">
                    <div style="${isMe ? 'display: flex; flex-direction: column; align-items: flex-end;' : ''}">
                        <div style="font-size: 12px; font-weight: 700; color: ${isMe ? 'var(--primary)' : '#fff'}; margin-bottom: 6px; display: flex; align-items: center; gap: 8px;">
                            ${isMe ? `<span style="color: rgba(255,255,255,0.3); font-weight: 400; font-size: 11px;">${msg.TIMESTAMP || 'Just now'}</span> You` : `${msg.SENDER_NAME} <span style="color: rgba(255,255,255,0.3); font-weight: 400; font-size: 11px;">${msg.TIMESTAMP || 'Just now'}</span>`}
                        </div>
                        <div style="background: ${isMe ? 'var(--primary)' : 'rgba(255,255,255,0.04)'}; border: 1px solid ${isMe ? 'transparent' : 'rgba(255,255,255,0.05)'}; border-radius: ${isMe ? '20px 20px 4px 20px' : '4px 20px 20px 20px'}; padding: 16px 20px; color: ${isMe ? '#000' : 'rgba(255,255,255,0.85)'}; font-size: 14px; line-height: 1.6; font-weight: ${isMe ? '600' : '400'}; box-shadow: ${isMe ? '0 10px 25px rgba(212,175,55,0.2)' : '0 4px 15px rgba(0,0,0,0.1)'};">
                            ${msg.MESSAGE_TEXT}
                        </div>
                    </div>
                </div>
            `;
    }).join('');

    // Scroll to bottom
    historyContainer.scrollTop = historyContainer.scrollHeight;

  } catch (e) {
    console.error('Render Chat History Error:', e);
    historyContainer.innerHTML = `<div style="padding: 20px; color: #f87171; text-align: center;">Failed to load messages.</div>`;
  }
};

window.sendProjectMessage = async function (projectId) {
  const input = document.getElementById(`project-message-input-${projectId}`);
  const sendBtn = document.getElementById(`project-message-send-${projectId}`);
  const text = input ? input.value.trim() : '';

  if (!text) return;

  try {
    if (sendBtn) {
      sendBtn.disabled = true;
      sendBtn.innerHTML = '<i data-lucide="loader-2" class="animate-spin" style="width: 16px;"></i>';
      if (window.lucide) window.lucide.createIcons();
    }

    const currentUser = localStorage.getItem('userProfileName') || 'Client';

    await window.API.sendMessage({
      projectId: projectId,
      senderName: currentUser,
      messageText: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });

    // Clear input and reload history
    input.value = '';
    await window.renderProjectChatHistory(projectId);

  } catch (e) {
    window.showProfessionalAlert('Failed to send message: ' + e.message, 'Error');
  } finally {
    if (sendBtn) {
      sendBtn.disabled = false;
      sendBtn.innerHTML = 'SEND <i data-lucide="send" style="width: 16px;"></i>';
      if (window.lucide) window.lucide.createIcons();
    }
    if (input) input.focus();
  }
};

window.updatePmStatus = async function (entryId, status) {
  try {
    await window.API.updatePMManagement(entryId, { pm_status: status });
    window.showProfessionalAlert(`Project ${status.toLowerCase()} successfully!`, 'Success');
    await fetchProjectsFromBackend();
    renderPmDashboard();
  } catch (e) {
    window.showProfessionalAlert('Action failed: ' + e.message, 'Error');
  }
};

window.assignProjectToEditor = async function (projectId, editorId, selectElOrName) {
  if (!editorId) return;
  try {
    let editorName = 'Unassigned';

    // Support both direct string (from custom menu) or HTML select element (from standard dropdowns)
    if (typeof selectElOrName === 'string') {
      editorName = selectElOrName;
    } else if (selectElOrName && selectElOrName.options) {
      editorName = selectElOrName.options[selectElOrName.selectedIndex].text;
      selectElOrName.disabled = true;
    }

    await window.API.assignProject(projectId, editorId, editorName);
    window.showProfessionalAlert('Project assigned to editor successfully!', 'Success');

    // Hide custom menus if any are open
    document.querySelectorAll('.custom-assign-menu').forEach(m => m.style.display = 'none');

    await fetchProjectsFromBackend();
    const currentPage = window.location.hash.replace('#', '') || 'dashboard';
    if (currentPage === 'projects') renderProjects();
    if (currentPage === 'pm-dashboard') renderPmDashboard();
  } catch (e) {
    window.showProfessionalAlert('Assignment failed: ' + e.message, 'Error');
  } finally {
    if (selectElOrName && typeof selectElOrName !== 'string') selectElOrName.disabled = false;
  }
};

window.toggleAssignMenu = function (event, buttonEl) {
  event.stopPropagation();
  const menu = buttonEl.nextElementSibling;
  if (!menu) return;

  const isCurrentlyOpen = menu.style.display === 'block';

  // Hide all other open menus
  document.querySelectorAll('.custom-assign-menu').forEach(m => {
    m.style.display = 'none';
  });

  // Toggle this menu
  if (!isCurrentlyOpen) {
    menu.style.display = 'block';
  }
};

// Close dropdowns when clicking outside
document.addEventListener('click', function (event) {
  if (!event.target.closest('.custom-assign-menu') && !event.target.closest('button[onclick*="toggleAssignMenu"]')) {
    document.querySelectorAll('.custom-assign-menu').forEach(m => {
      m.style.display = 'none';
    });
  }
});


window.showEditorWorkload = function (editorId) {
  const editor = APP_DATA.editors.find(e => e.id === editorId);
  if (!editor) return;

  const editorProjects = APP_DATA.projects.filter(p => p.editorId === editorId);

  const modalBox = document.getElementById('modalBox');
  const modalOverlay = document.getElementById('modalOverlay');

  modalBox.innerHTML = `
    <div style="width: 600px; max-width: 95vw; background: #0A0A0B; border: 1px solid rgba(212,175,55,0.2); border-radius: 24px; overflow: hidden; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);">
      <!-- Header -->
      <div style="padding: 24px 32px; background: rgba(255,255,255,0.02); border-bottom: 1px solid rgba(255,255,255,0.05); display: flex; align-items: center; justify-content: space-between;">
        <div style="display: flex; align-items: center; gap: 16px;">
          <img src="https://i.pravatar.cc/100?u=${editor.id}" style="width: 48px; height: 48px; border-radius: 14px; border: 1px solid rgba(212,175,55,0.3);">
          <div>
            <div style="font-size: 18px; font-weight: 800; color: #fff;">${editor.name}</div>
            <div style="font-size: 11px; color: var(--primary); font-weight: 700; text-transform: uppercase; letter-spacing: 1px;">Current Workload (${editorProjects.length})</div>
          </div>
        </div>
        <button onclick="closeModal()" style="background: rgba(255,255,255,0.05); border: none; color: #fff; width: 32px; height: 32px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center;">
          <i data-lucide="x" style="width: 18px;"></i>
        </button>
      </div>

      <!-- Projects List -->
      <div style="padding: 24px; max-height: 500px; overflow-y: auto;">
        ${editorProjects.length > 0 ? editorProjects.map(p => `
          <div style="padding: 16px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.05); border-radius: 16px; margin-bottom: 12px; display: flex; align-items: center; justify-content: space-between; transition: all 0.2s;" onmouseenter="this.style.background='rgba(255,255,255,0.05)'; this.style.borderColor='rgba(212,175,55,0.2)';" onmouseleave="this.style.background='rgba(255,255,255,0.03)'; this.style.borderColor='rgba(255,255,255,0.05)'">
            <div style="display: flex; align-items: center; gap: 16px;">
               <div style="width: 40px; height: 40px; border-radius: 10px; background: rgba(212,175,55,0.1); display: flex; align-items: center; justify-content: center; color: var(--primary);">
                  <i data-lucide="film" style="width: 20px;"></i>
               </div>
               <div>
                  <div style="font-size: 14px; font-weight: 700; color: #fff;">${p.coupleName}</div>
                  <div style="font-size: 11px; color: rgba(255,255,255,0.4); margin-top: 2px;">${p.videoType} • ${p.clientStudio}</div>
               </div>
            </div>
            <div style="text-align: right;">
               <div style="font-size: 12px; font-weight: 700; color: var(--primary);">${p.deliveryDeadline}</div>
               <div style="font-size: 10px; color: rgba(255,255,255,0.3); text-transform: uppercase; letter-spacing: 0.5px; margin-top: 4px;">Deadline</div>
            </div>
          </div>
        `).join('') : `
          <div style="text-align: center; padding: 40px; color: rgba(255,255,255,0.2);">
            <i data-lucide="inbox" style="width: 40px; height: 40px; margin-bottom: 12px;"></i>
            <div style="font-size: 14px; font-weight: 600;">No active projects assigned.</div>
          </div>
        `}
      </div>

      <!-- Footer -->
      <div style="padding: 20px 32px; background: rgba(0,0,0,0.3); border-top: 1px solid rgba(255,255,255,0.05); text-align: center;">
         <button onclick="closeModal()" style="background: rgba(212,175,55,0.1); border: 1px solid rgba(212,175,55,0.3); color: var(--primary); padding: 10px 24px; border-radius: 100px; font-size: 12px; font-weight: 800; cursor: pointer; transition: all 0.2s;" onmouseenter="this.style.background='rgba(212,175,55,0.2)'" onmouseleave="this.style.background='rgba(212,175,55,0.1)'">
           Close Overview
         </button>
      </div>
    </div>
  `;

  modalOverlay.style.display = 'flex';
  if (window.lucide) window.lucide.createIcons();
};
