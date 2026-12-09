const API_BASE_URL = '/api/v1';

export const api = {
  async get(endpoint: string) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Accept': 'application/json',
      }
    });
    if (!response.ok) {
      if (response.status === 401) return null;
      throw new Error(`API Error: ${response.statusText}`);
    }
    const contentType = response.headers.get("content-type");
    if (contentType && contentType.indexOf("application/json") !== -1) {
      return response.json();
    }
    return null;
  },

  async post(endpoint: string, data: any) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
      },
      body: JSON.stringify(data),
    });

    if (response.status >= 200 && response.status < 300) {
      return response.json();
    }

    let errorMessage = `API Error: ${response.statusText}`;
    try {
      const errorData = await response.json();
      if (errorData.message) {
        errorMessage = errorData.message;
      } else if (errorData.errors) {
        const errors = Object.values(errorData.errors).flat();
        errorMessage = errors.join(', ');
      }
    } catch (e) {
    }
    throw new Error(errorMessage);
  },
};

export const contentApi = {
  getLandingContent: () => api.get('/landing-content'),
};

export const labsApi = {
  getAll: () => api.get('/labs'),
  getById: (id: string) => api.get(`/labs/${id}`),
};

export const coursesApi = {
  getByLabId: (labId: string) => api.get(`/labs/${labId}/courses`),
  getById: (id: string) => api.get(`/courses/${id}`),
};

export const practicumsApi = {
  getAll: () => api.get('/practicums'),
  getRandom: () => api.get('/practicums/random'),
  getById: (id: string) => api.get(`/practicums/${id}`),
  getK3Status: (id: string) => api.get(`/practicums/${id}/k3-status`),
  saveWorkPermit: (id: string, data: any) => api.post(`/practicums/${id}/work-permit`, data),
  submitLogbook: (id: string, data: any) => api.post(`/practicums/${id}/logbook`, data),
};

export const safetyChecklistApi = {
  getItems: () => api.get('/safety-checklist'),
};

export const pretestApi = {
  checkNim: (nim: string, name: string, confirmName?: boolean) =>
    api.post('/pretest/check-nim', { nim, name, confirm_name: confirmName || false }),
  getQuestions: (practicumId?: string | null) => {
    const params = practicumId ? `?practicum_id=${practicumId}` : '';
    return api.get(`/pretest/questions${params}`);
  },
  submit: (data: any) => api.post('/pretest/submit', data),
};

export const logbookExportApi = {
  getPracticums: () => api.post('/logbook/practicums', {}),
  exportDownload: async (data: any) => {
    const response = await fetch(`${API_BASE_URL}/logbook/export`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      try {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Gagal mengekspor logbook.');
      } catch (e) {
        throw new Error('Gagal mengekspor logbook.');
      }
    }

    const blob = await response.blob();
    const safeName = (data.name || 'User').replace(/[^a-zA-Z0-9 ]/g, '').replace(/\s+/g, '_');
    const filename = `Logbook_${data.nim || 'Student'}_${safeName}_${new Date().toISOString().slice(0,10)}.${data.format}`;
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  },
};

export const authApi = {
  getUser: () => api.get('/user'),
};


