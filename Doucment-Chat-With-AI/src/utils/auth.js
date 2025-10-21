export const API_URL = 'http://localhost:8000';

export const isAuthenticated = () => {
  const token = localStorage.getItem('access_token');
  const username = localStorage.getItem('username');
  return !!(token && username);
};

export const getCurrentUser = () => {
  return {
    username: localStorage.getItem('username'),
    token: localStorage.getItem('access_token'),
  };
};

export const logout = () => {
  localStorage.removeItem('access_token');
  localStorage.removeItem('username');
};

export const fetchWithAuth = async (url, options = {}) => {
  const token = localStorage.getItem('access_token');
  
  const headers = {
    ...options.headers,
    'Authorization': `Bearer ${token}`,
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    logout();
    window.location.reload();
  }

  return response;
};