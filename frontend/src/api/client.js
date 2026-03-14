const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || (() => {
  const protocol = window.location.protocol;
  const hostname = window.location.hostname;
  return `${protocol}//${hostname}:8001`;
})();

async function request(path, options = {}, token) {
  try {
    console.log(`📤 ${options.method || 'GET'} ${API_BASE_URL}${path}`);
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers || {}),
      },
    });
    const payload = await response.json().catch(() => ({}));
    
    if (!response.ok) {
      const errorMsg = payload.detail || payload.message || `Error: HTTP ${response.status}`;
      console.error(`❌ [${response.status}] ${path}:`, payload);
      throw new Error(errorMsg);
    }
    
    console.log(`✅ ${response.status} ${path}`);
    return payload;
  } catch (error) {
    console.error(`API request failed:`, error);
    throw error;
  }
}

export const api = {
  signup: (body) => request("/api/auth/signup", { method: "POST", body: JSON.stringify(body) }),
  login: (body) => request("/api/auth/login", { method: "POST", body: JSON.stringify(body) }),
  uploadResume: (file, token) => {
    const formData = new FormData();
    formData.append("file", file);
    return request("/api/resumes/upload", { method: "POST", body: formData }, token);
  },
  resumePlan: (body, token) => request("/api/resumes/plan", { method: "POST", body: JSON.stringify(body) }, token),
  dashboard: (token) => request("/api/resumes/dashboard", {}, token),
  startInterview: (body, token) => request("/api/interviews/start", { method: "POST", body: JSON.stringify(body) }, token),
  submitInterview: (sessionId, body, token) =>
    request(`/api/interviews/${sessionId}/submit`, { method: "POST", body: JSON.stringify(body) }, token),
  careerPlan: (body, token) =>
    request("/api/recommendations/career-plan", { method: "POST", body: JSON.stringify(body) }, token),
  learningResources: (token) => request("/api/learning/resources", {}, token),
  searchVideos: (body, token) => request("/api/learning/search", { method: "POST", body: JSON.stringify(body) }, token),
  skillTutorials: (skill, token) => request(`/api/learning/tutorials/${skill}`, {}, token),
};
