// API client to communicate with backend server

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Save scan to database
export async function saveScanToDatabase(scanData) {
  try {
    const response = await fetch(`${API_BASE_URL}/scans`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(scanData)
    });
    return await response.json();
  } catch (error) {
    console.error('Failed to save scan:', error);
    return { success: false, error: error.message };
  }
}

// Get scan history from database
export async function getScanHistory(userEmail) {
  try {
    const url = userEmail 
      ? `${API_BASE_URL}/scans?userEmail=${encodeURIComponent(userEmail)}`
      : `${API_BASE_URL}/scans`;
    const response = await fetch(url);
    const data = await response.json();
    return data.success ? data.data : [];
  } catch (error) {
    console.error('Failed to fetch scan history:', error);
    return [];
  }
}

// Delete scan from history
export async function deleteScan(scanId) {
  try {
    const response = await fetch(`${API_BASE_URL}/scans/${scanId}`, {
      method: 'DELETE'
    });
    return await response.json();
  } catch (error) {
    console.error('Failed to delete scan:', error);
    return { success: false, error: error.message };
  }
}

// User registration
export async function registerUser(userData) {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    return await response.json();
  } catch (error) {
    console.error('Registration failed:', error);
    return { success: false, error: error.message };
  }
}

// User login
export async function loginUser(credentials) {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    return await response.json();
  } catch (error) {
    console.error('Login failed:', error);
    return { success: false, error: error.message };
  }
}

// Submit contact form
export async function submitContactForm(formData) {
  try {
    const response = await fetch(`${API_BASE_URL}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    return await response.json();
  } catch (error) {
    console.error('Failed to submit contact form:', error);
    return { success: false, error: error.message };
  }
}

// Check server health
export async function checkServerHealth() {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    return await response.json();
  } catch (error) {
    console.error('Server health check failed:', error);
    return { success: false, error: 'Server is not reachable' };
  }
}
