// Renderer process script
document.addEventListener('DOMContentLoaded', async () => {
  const content = document.getElementById('content');
  
  // Get backend URL from main process
  const backendUrl = await window.electronAPI.getBackendUrl();
  
  // Initialize app
  initializeApp(backendUrl);
});

async function initializeApp(backendUrl) {
  const content = document.getElementById('content');
  
  try {
    // Test backend connection
    const response = await fetch(`${backendUrl}/health`);
    const data = await response.json();
    
    content.innerHTML = `
      <div class="status">
        <h2>Connected to Backend</h2>
        <p>Status: ${data.status}</p>
        <p>Backend URL: ${backendUrl}</p>
      </div>
    `;
  } catch (error) {
    content.innerHTML = `
      <div class="error">
        <h2>Connection Error</h2>
        <p>Could not connect to backend at ${backendUrl}</p>
        <p>Make sure the backend server is running.</p>
      </div>
    `;
  }
}

// Example: Fetch user data
async function fetchUserData(userId, backendUrl) {
  try {
    const response = await fetch(`${backendUrl}/api/data/${userId}`);
    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error fetching user data:', error);
    throw error;
  }
}

// Example: Save user data
async function saveUserData(userId, data, backendUrl) {
  try {
    const response = await fetch(`${backendUrl}/api/data/${userId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });
    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error saving user data:', error);
    throw error;
  }
}
