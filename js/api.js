// ============================================================
// Wed Fusion Studio — API Layer (Local Backend → Supabase)
// ============================================================

const API = {
  BASE_URL: 'http://localhost:5000',

  // ── GET ALL PROJECTS FROM SUPABASE ──
  async getLiveDashboardData(params = {}) {
    try {
      const queryString = new URLSearchParams(params).toString();
      const url = `${this.BASE_URL}/api/projects${queryString ? '?' + queryString : ''}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Server error: ${response.status}`);
      const json = await response.json();
      // Backend returns { success: true, data: [...] }
      if (json.success && Array.isArray(json.data)) {
        return json.data;
      }
      return [];
    } catch (error) {
      console.error('❌ Dashboard API Error (is backend running?):', error.message);
      throw error;
    }
  },

  async getEditors() {
    try {
      const response = await fetch(`${this.BASE_URL}/api/editors`);
      if (!response.ok) throw new Error(`Server error: ${response.status}`);
      const json = await response.json();
      return json.success && Array.isArray(json.data) ? json.data : [];
    } catch (error) {
      console.error('❌ Editors API Error:', error.message);
      return [];
    }
  },

  async getInvoices(params = {}) {
    try {
      const queryString = new URLSearchParams(params).toString();
      const url = `${this.BASE_URL}/api/invoices${queryString ? '?' + queryString : ''}`;
      const response = await fetch(url);
      const json = await response.json();
      if (!json.success) throw new Error(json.error || 'Failed to fetch invoices');
      return json.data;
    } catch (error) {
      console.error('❌ Fetch Invoices Error:', error);
      throw error;
    }
  },

  async getRevisions(params = {}) {
    try {
      const queryString = new URLSearchParams(params).toString();
      const url = `${this.BASE_URL}/api/revisions${queryString ? '?' + queryString : ''}`;
      const response = await fetch(url);
      const json = await response.json();
      if (!json.success) throw new Error(json.error || 'Failed to fetch revisions');
      return json.data;
    } catch (error) {
      console.error('❌ Fetch Revisions Error:', error);
      throw error;
    }
  },

  async createInvoice(data) {
    try {
      const response = await fetch(`${this.BASE_URL}/api/invoices`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!response.ok) {
        const text = await response.text();
        throw new Error(text.includes('<!DOCTYPE') ? 'Server Route Not Found (404)' : text);
      }
      const json = await response.json();
      if (!json.success) throw new Error(json.error || 'Failed to create invoice');
      return json;
    } catch (error) {
      console.error('❌ Create Invoice Error:', error);
      throw error;
    }
  },

  async getFileLinks(params = {}) {
    try {
      const queryString = new URLSearchParams(params).toString();
      const url = `${this.BASE_URL}/api/file-links${queryString ? '?' + queryString : ''}`;
      const response = await fetch(url);
      const json = await response.json();
      if (!json.success) throw new Error(json.error || 'Failed to fetch file links');
      return json.data;
    } catch (error) {
      console.error('❌ Fetch File Links Error:', error);
      throw error;
    }
  },

  // ── GET OVERVIEW DATA FROM SUPABASE ──
  async getOverviewData(params = {}) {
    try {
      const queryString = new URLSearchParams(params).toString();
      const url = `${this.BASE_URL}/api/overview${queryString ? '?' + queryString : ''}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Server error: ${response.status}`);
      const json = await response.json();
      if (json.success && Array.isArray(json.data)) {
        return json.data;
      }
      return [];
    } catch (error) {
      console.error('❌ Overview API Error:', error.message);
      throw error;
    }
  },

  async assignProject(projectId, editorId, editorName, editorPayout) {
    try {
      const response = await fetch(`${this.BASE_URL}/api/projects/assign/${projectId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ editorId, editorName, editorPayout })
      });
      const json = await response.json();
      if (!json.success) throw new Error(json.error || 'Failed to assign project');
      return json;
    } catch (error) {
      console.error('❌ Assign Project Error:', error.message);
      throw error;
    }
  },

  async getPMManagement() {
    try {
      const response = await fetch(`${this.BASE_URL}/api/pm-management`);
      if (!response.ok) throw new Error(`Server error: ${response.status}`);
      const json = await response.json();
      return json.success && Array.isArray(json.data) ? json.data : [];
    } catch (error) {
      console.error('❌ PM Management GET Error:', error.message);
      return [];
    }
  },

  async updatePMManagement(id, updates) {
    try {
      const response = await fetch(`${this.BASE_URL}/api/pm-management/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      const json = await response.json();
      if (!json.success) throw new Error(json.error || 'Failed to update PM management');
      return json;
    } catch (error) {
      console.error('❌ PM Management PATCH Error:', error.message);
      throw error;
    }
  },

  // ── GET PRODUCTION PROGRESS DATA ──
  async getProductionData(params = {}) {
    try {
      const queryString = new URLSearchParams(params).toString();
      const url = `${this.BASE_URL}/api/production${queryString ? '?' + queryString : ''}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Server error: ${response.status}`);
      const json = await response.json();
      if (json.success && Array.isArray(json.data)) {
        return json.data;
      }
      return [];
    } catch (error) {
      console.error('❌ Production API Error:', error.message);
      throw error;
    }
  },

  // ── UPDATE PRODUCTION PROGRESS ──
  async updateProductionData(projectId, updates) {
    try {
      const response = await fetch(`${this.BASE_URL}/api/production/${projectId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      if (!response.ok) throw new Error(`Server error: ${response.status}`);
      const json = await response.json();
      return json;
    } catch (error) {
      console.error('❌ Update Production API Error:', error.message);
      throw error;
    }
  },

  // ── GET INTERNAL NOTES FROM SUPABASE ──
  async getInternalNotes(params = {}) {
    try {
      const queryString = new URLSearchParams(params).toString();
      const url = `${this.BASE_URL}/api/internal-notes${queryString ? '?' + queryString : ''}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Server error: ${response.status}`);
      const json = await response.json();
      if (json.success && Array.isArray(json.data)) {
        return json.data;
      }
      return [];
    } catch (error) {
      console.error('❌ Internal Notes API Error:', error.message);
      throw error;
    }
  },

  // ── GET FEEDBACK COMMENTS ──
  async getFeedback(params = {}) {
    try {
      const queryString = new URLSearchParams(params).toString();
      const url = `${this.BASE_URL}/api/feedback${queryString ? '?' + queryString : ''}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Server error: ${response.status}`);
      const json = await response.json();
      return json.success && Array.isArray(json.data) ? json.data : [];
    } catch (error) {
      console.error('❌ Feedback API Error:', error.message);
      return [];
    }
  },

  // ── ADD FEEDBACK COMMENT ──
  async addFeedback(data) {
    try {
      const response = await fetch(`${this.BASE_URL}/api/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const json = await response.json();
      if (!json.success) throw new Error(json.error || 'Failed to add feedback');
      return json;
    } catch (error) {
      console.error('❌ Feedback POST Error:', error.message);
      throw error;
    }
  },

  // ── RESOLVE FEEDBACK COMMENT ──
  async resolveFeedback(commentId, resolvedBy) {
    try {
      const response = await fetch(`${this.BASE_URL}/api/feedback/${commentId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resolvedBy })
      });
      const json = await response.json();
      if (!json.success) throw new Error(json.error || 'Failed to resolve feedback');
      return json;
    } catch (error) {
      console.error('❌ Feedback PATCH Error:', error.message);
      throw error;
    }
  },

  // ── VIDEO UPLOAD & RETRIEVAL (Using XHR for Progress) ──
  async uploadVideo(projectId, file, versionId, onProgress) {
    return new Promise((resolve, reject) => {
      const formData = new FormData();
      formData.append('video', file);
      formData.append('versionId', versionId || 'V1');

      const xhr = new XMLHttpRequest();
      xhr.open('POST', `${this.BASE_URL}/api/upload-video/${projectId}`, true);

      // Track Upload Progress
      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable && onProgress) {
          const percent = Math.round((event.loaded / event.total) * 100);
          onProgress({
            percent,
            loadedMB: (event.loaded / (1024 * 1024)).toFixed(2),
            totalMB: (event.total / (1024 * 1024)).toFixed(2)
          });
        }
      };

      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            resolve(JSON.parse(xhr.responseText));
          } catch (e) {
            reject(new Error('Invalid server response'));
          }
        } else {
          try {
            const error = JSON.parse(xhr.responseText);
            reject(new Error(error.error || `Server error: ${xhr.status}`));
          } catch (e) {
            reject(new Error(`Server error: ${xhr.status}`));
          }
        }
      };

      xhr.onerror = () => reject(new Error('Network error occurred'));
      xhr.send(formData);
    });
  },

  async getProjectVideo(projectId, versionId = null) {
    try {
      const url = versionId 
        ? `${this.BASE_URL}/api/project-video/${projectId}?versionId=${versionId}`
        : `${this.BASE_URL}/api/project-video/${projectId}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Server error: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error('❌ Get Video Error:', error.message);
      throw error;
    }
  },

  async getProjectVideos(projectId) {
    try {
      const response = await fetch(`${this.BASE_URL}/api/project-videos/${projectId}`);
      if (!response.ok) throw new Error(`Server error: ${response.status}`);
      const json = await response.json();
      return json.success ? json.versions : [];
    } catch (error) {
      console.error('❌ Get Videos Error:', error.message);
      return [];
    }
  },

  // ── SAVE INTERNAL NOTE ──
  async saveInternalNote(noteData) {
    try {
      const response = await fetch(`${this.BASE_URL}/api/internal-notes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(noteData)
      });
      const json = await response.json();
      if (!json.success) throw new Error(json.error || 'Failed to save note');
      return json;
    } catch (error) {
      console.error('❌ Save Note Error:', error);
      throw error;
    }
  },

  async updateInternalNote(noteId, updates) {
    try {
      const response = await fetch(`${this.BASE_URL}/api/internal-notes/${noteId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      const json = await response.json();
      if (!json.success) throw new Error(json.error || 'Failed to update note');
      return json;
    } catch (error) {
      console.error('❌ Update Note Error:', error);
      throw error;
    }
  },

  async deleteInternalNote(noteId) {
    try {
      const response = await fetch(`${this.BASE_URL}/api/internal-notes/${noteId}`, {
        method: 'DELETE'
      });
      const json = await response.json();
      if (!json.success) throw new Error(json.error || 'Failed to delete note');
      return json;
    } catch (error) {
      console.error('❌ Delete Note Error:', error);
      throw error;
    }
  },

  async getCalendarBookings() {
    try {
      const response = await fetch('https://n8n.srv1118294.hstgr.cloud/webhook/Calendar');
      if (!response.ok) throw new Error('Failed to fetch calendar bookings');
      const data = await response.json();
      return Array.isArray(data) ? data : [];
    } catch (error) {
      console.error('Fetch Calendar Error:', error);
      return [];
    }
  },

  // ── CREATE NEW PROJECT → SUPABASE ──
  async submitBooking(bookingData) {
    try {
      const response = await fetch(`${this.BASE_URL}/api/projects`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: 'PRJ-' + Date.now().toString(36).toUpperCase(),
          coupleName: bookingData.coupleName,
          clientName: bookingData.clientName || bookingData.clientStudio,
          clientEmail: bookingData.clientEmail || '',
          deliveryDeadline: bookingData.deliveryDeadline || '',
          videoType: bookingData.package || bookingData.videoType || 'Project Video',
          priority: bookingData.priority || 'Normal',
          totalValue: Number(bookingData.totalValue) || 0,
          paidAmount: Number(bookingData.paidAmount) || 0,
          footageLink: bookingData.footageLink || '',
          clientInstructions: bookingData.instructions || '',
          status: bookingData.status || 'Active',
          progress: bookingData.progress || 0
        })
      });
      const json = await response.json();
      if (!json.success) throw new Error(json.error || 'Project creation failed');
      return json;
    } catch (error) {
      console.error('❌ Submit Project Error:', error);
      throw error;
    }
  },

  // ── UPDATE PROJECT STATUS ──
  async updateProjectStatus(projectId, status, extraData = {}) {
    try {
      const response = await fetch(`${this.BASE_URL}/api/projects/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectId, status, ...extraData })
      });
      return true;
    } catch (error) {
      console.error('Update Status Error:', error);
      return false;
    }
  },

  // ── GET ALL LOCK DATE BOOKINGS ──
  async getLockDates() {
    try {
      const response = await fetch(`${this.BASE_URL}/api/lock-dates`);
      const json = await response.json();
      return json.success ? json.data : [];
    } catch (error) {
      console.error('Get Lock Dates Error:', error);
      return [];
    }
  },

  // ── SUBMIT LOCK DATE BOOKING ──
  async submitLockDate(bookingData) {
    try {
      const response = await fetch(`${this.BASE_URL}/api/lock-dates`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData)
      });
      const json = await response.json();
      if (!json.success) throw new Error(json.error || 'Lock date failed');
      return json;
    } catch (error) {
      console.error('Lock Date Error:', error);
      throw error;
    }
  },

  // ── CLIENT LOGIN ──
  async login(email, password) {
    try {
      const response = await fetch(`${this.BASE_URL}/api/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const json = await response.json();
      return json;
    } catch (error) {
      console.error('❌ Login API Error:', error.message);
      return { success: false, error: error.message };
    }
  },

  async updateProjectOverview(projectId, updates) {
    try {
      const response = await fetch(`${this.BASE_URL}/api/overview/${projectId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      const json = await response.json();
      if (!json.success) throw new Error(json.error || 'Failed to update overview');
      return json;
    } catch (error) {
      console.error('❌ Update Overview Error:', error);
      throw error;
    }
  },
  
  async deleteInvoice(invoiceId) {
    try {
      const response = await fetch(`${this.BASE_URL}/api/invoices/${invoiceId}`, {
        method: 'DELETE'
      });
      if (!response.ok) {
        const text = await response.text();
        throw new Error(text.includes('<!DOCTYPE') ? 'Server Route Not Found (404)' : text);
      }
      const json = await response.json();
      if (!json.success) throw new Error(json.error || 'Failed to delete invoice');
      return json;
    } catch (error) {
      console.error('❌ Delete Invoice Error:', error);
      throw error;
    }
  },

  async updateInvoice(invoiceId, updates) {
    try {
      const response = await fetch(`${this.BASE_URL}/api/invoices/${invoiceId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      if (!response.ok) {
        const text = await response.text();
        throw new Error(text.includes('<!DOCTYPE') ? 'Server Route Not Found (404)' : text);
      }
      const json = await response.json();
      if (!json.success) throw new Error(json.error || 'Failed to update invoice');
      return json;
    } catch (error) {
      console.error('❌ Update Invoice Error:', error);
      throw error;
    }
  },

  async getRevisions() {
    try {
      const response = await fetch(`${this.BASE_URL}/api/revisions`);
      const json = await response.json();
      return json.success ? json.data : [];
    } catch (error) {
      console.error('❌ Get Revisions Error:', error);
      return [];
    }
  },

  async submitRevision(revisionData) {
    try {
      const response = await fetch(`${this.BASE_URL}/api/revisions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(revisionData)
      });
      const json = await response.json();
      if (!json.success) throw new Error(json.error || 'Failed to submit revision');
      return json;
    } catch (error) {
      console.error('❌ Submit Revision Error:', error);
      throw error;
    }
  },

  async updateRevisionStatus(projectId, version, status) {
    try {
      const response = await fetch(`${this.BASE_URL}/api/revisions`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectId, version, status })
      });
      const json = await response.json();
      if (!json.success) throw new Error(json.error || 'Failed to update revision status');
      return json;
    } catch (error) {
      console.error('❌ Update Revision Status Error:', error);
      throw error;
    }
  },

  async updateRevisionDeadline(projectId, version, deadline) {
    try {
      const response = await fetch(`${this.BASE_URL}/api/revisions`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectId, version, deadline })
      });
      const json = await response.json();
      if (!json.success) throw new Error(json.error || 'Failed to update revision deadline');
      return json;
    } catch (error) {
      console.error('❌ Update Revision Deadline Error:', error);
      throw error;
    }
  },

  // ── MESSAGING API ──
  async getMessages(projectId) {
    try {
      const response = await fetch(`${this.BASE_URL}/api/messages/${projectId}`);
      if (!response.ok) throw new Error(`Server error: ${response.status}`);
      const json = await response.json();
      return json.success && Array.isArray(json.data) ? json.data : [];
    } catch (error) {
      console.error('❌ Messages GET Error:', error.message);
      return [];
    }
  },

  async sendMessage(data) {
    try {
      const response = await fetch(`${this.BASE_URL}/api/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const json = await response.json();
      if (!json.success) throw new Error(json.error || 'Failed to send message');
      return json;
    } catch (error) {
      console.error('❌ Messages POST Error:', error.message);
      throw error;
    }
  }
};

window.API = API;

// Auto-test connection on load
window.addEventListener('DOMContentLoaded', () => {
  API.testConnection();
});
