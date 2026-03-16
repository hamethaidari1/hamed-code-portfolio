const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const getToken = () => localStorage.getItem('token');

export const authAPI = {
  register: async (data) => {
    console.log('Registering user:', data);
    const response = await fetch(`${API_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  login: async (data) => {
    console.log('Logging in:', data.email);
    const response = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  me: async (token) => {
    const response = await fetch(`${API_URL}/api/auth/me`, {
      headers: { 'Authorization': `Bearer ${token}` },
    });
    return response.json();
  },

  logout: async () => {
    const response = await fetch(`${API_URL}/api/auth/logout`, {
      method: 'POST',
    });
    return response.json();
  }
};

export const projectsAPI = {
  getAll: async (params?: { featured?: boolean; status?: string }) => {
    const token = getToken();
    console.log('Fetching projects, token:', token ? 'exists' : 'missing');
    
    const query = new URLSearchParams();
    if (params?.featured) query.append('featured', 'true');
    if (params?.status) query.append('status', params.status);

    const headers: Record<string, string> = {};
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const response = await fetch(`${API_URL}/api/projects?${query.toString()}`, { headers });
    const data = await response.json();
    console.log('Projects response:', data);
    return data;
  },

  getById: async (id: string) => {
    const token = getToken();
    const headers: Record<string, string> = {};
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const response = await fetch(`${API_URL}/api/projects/${id}`, { headers });
    return response.json();
  },

  create: async (data: any) => {
    const token = getToken();
    console.log('Creating project:', data);
    console.log('Token:', token ? 'exists' : 'MISSING!');

    const response = await fetch(`${API_URL}/api/projects`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data),
    });
    
    const resData = await response.json();
    console.log('Create response status:', response.status);
    console.log('Create response data:', resData);
    
    if (!response.ok) {
      throw new Error(resData.error || 'Failed to create');
    }
    return resData;
  },

  update: async (id: string, data: any) => {
    const token = getToken();
    console.log('Updating project:', id, data);
    const response = await fetch(`${API_URL}/api/projects/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data),
    });
    
    const resData = await response.json();
    if (!response.ok) throw new Error(resData.error || 'Failed to update');
    return resData;
  },

  delete: async (id: string) => {
    const token = getToken();
    console.log('Deleting project:', id);
    const response = await fetch(`${API_URL}/api/projects/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` },
    });
    
    const resData = await response.json();
    if (!response.ok) throw new Error(resData.error || 'Failed to delete');
    return resData;
  },

  toggleFeature: async (id: string, featured: boolean) => {
    const token = getToken();
    const response = await fetch(`${API_URL}/api/projects/${id}/feature`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ featured }),
    });
    return response.json();
  }
};

export const uploadAPI = {
  uploadImage: async (file: File) => {
    const token = getToken();
    const formData = new FormData();
    formData.append('image', file);

    const response = await fetch(`${API_URL}/api/upload`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` },
      body: formData,
    });
    
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Upload failed');
    return data;
  }
};
