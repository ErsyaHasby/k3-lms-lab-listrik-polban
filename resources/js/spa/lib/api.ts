const API_BASE_URL = '/api/v1';

export const api = {
  async get(endpoint: string) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`);
    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`);
    }
    return response.json();
  },

  async post(endpoint: string, data: any) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
      },
      body: JSON.stringify(data),
    });

    // Check if status is in 2xx range (success)
    if (response.status >= 200 && response.status < 300) {
      return response.json();
    }

    // Handle errors
    let errorMessage = `API Error: ${response.statusText}`;
    try {
      const errorData = await response.json();
      if (errorData.message) {
        errorMessage = errorData.message;
      } else if (errorData.errors) {
        // Laravel validation errors
        const errors = Object.values(errorData.errors).flat();
        errorMessage = errors.join(', ');
      }
    } catch (e) {
      // If response is not JSON, use status text
    }
    throw new Error(errorMessage);
  },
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
  submitLogbook: (id: string, data: {
    student_name: string;
    student_nim: string;
    logbook_data?: Array<{
      tanggal: string;
      pertemuan: string;
      kegiatan: string;
      evaluasi: string;
      keterangan: string;
      validasi: string;
    }>
  }) => api.post(`/practicums/${id}/logbook`, data),
};

export const safetyChecklistApi = {
  getItems: () => api.get('/safety-checklist'),
};
