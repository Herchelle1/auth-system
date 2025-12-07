const API_BASE = "http://localhost:5000";
let token = null;

const output = document.getElementById("output");

// Helper function
function showMessage(data) {
  if (data.message) {
    output.innerHTML = `<strong>${data.message}</strong><br><pre>${JSON.stringify(data, null, 2)}</pre>`;
  } else {
    output.innerHTML = `<pre>${JSON.stringify(data, null, 2)}</pre>`;
  }
}

// Register
document.getElementById("registerForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("regName").value;
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;

  const res = await fetch(`${API_BASE}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });

  const data = await res.json();
  showMessage(data);
});

// Login
document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("logEmail").value;
  const password = document.getElementById("logPassword").value;

  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();

  if (data.token) {
    token = data.token;
  }

  showMessage(data);
});

// Profile
document.getElementById("profileBtn").addEventListener("click", async () => {
  const res = await fetch(`${API_BASE}/api/profile`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await res.json();
  showMessage(data);
});

