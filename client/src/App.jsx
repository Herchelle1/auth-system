// client/src/App.jsx
import { useState } from "react";

const API_BASE = "http://localhost:5000";

export default function App() {
  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [token, setToken] = useState(null);
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch(`${API_BASE}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(registerData),
      });
      const data = await res.json();
      setOutput(JSON.stringify(data, null, 2));
    } catch (err) {
      setOutput("Error registering user");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginData),
      });
      const data = await res.json();
      if (data.token) {
        setToken(data.token);
      }
      setOutput(JSON.stringify(data, null, 2));
    } catch (err) {
      setOutput("Error logging in");
    } finally {
      setLoading(false);
    }
  };

  const handleProfile = async () => {
    if (!token) {
      setOutput("Please login first to get profile");
      return;
    }
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch(`${API_BASE}/api/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      setOutput(JSON.stringify(data, null, 2));
    } catch (err) {
      setOutput("Error fetching profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
      <div className="max-w-5xl w-full grid gap-8 md:grid-cols-2">
        {/* Left: Hero / Info */}
        <div className="flex flex-col justify-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-slate-200 px-3 py-1 text-xs font-medium text-slate-700 w-fit mb-4">
            🔐 Auth Demo • Node.js + JWT
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Secure Authentication System with{" "}
            <span className="text-indigo-600">JWT & MongoDB</span>
          </h1>
          <p className="text-slate-600 mb-6">
            Register users, log in with encrypted passwords, and access protected
            routes using JSON Web Tokens. Perfect base for SaaS apps, dashboards,
            and client projects.
          </p>
          <ul className="space-y-2 text-sm text-slate-700 mb-6">
            <li>✅ User registration & login</li>
            <li>✅ Password hashing with bcrypt</li>
            <li>✅ JWT-based auth with protected APIs</li>
            <li>✅ Role-ready (Admin/User) backend structure</li>
          </ul>
          <p className="text-xs text-slate-500">
            Tip: Use dev tools to inspect network requests hitting your Node.js API.
          </p>
        </div>

        {/* Right: Forms */}
        <div className="bg-white shadow-lg rounded-xl p-6 space-y-6">
          {/* Register */}
          <div>
            <h2 className="text-lg font-semibold text-slate-900 mb-3">
              Register
            </h2>
            <form
              onSubmit={handleRegister}
              className="space-y-3 text-sm"
            >
              <input
                type="text"
                placeholder="Name"
                value={registerData.name}
                onChange={(e) =>
                  setRegisterData({ ...registerData, name: e.target.value })
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={registerData.email}
                onChange={(e) =>
                  setRegisterData({ ...registerData, email: e.target.value })
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={registerData.password}
                onChange={(e) =>
                  setRegisterData({ ...registerData, password: e.target.value })
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
              <button
                type="submit"
                className="w-full rounded-lg bg-indigo-600 text-white py-2 font-medium hover:bg-indigo-700 transition"
              >
                {loading ? "Processing..." : "Register"}
              </button>
            </form>
          </div>

          <hr className="border-slate-200" />

          {/* Login */}
          <div className="space-y-3 text-sm">
            <h2 className="text-lg font-semibold text-slate-900">
              Login
            </h2>
            <form onSubmit={handleLogin} className="space-y-3">
              <input
                type="email"
                placeholder="Email"
                value={loginData.email}
                onChange={(e) =>
                  setLoginData({ ...loginData, email: e.target.value })
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={loginData.password}
                onChange={(e) =>
                  setLoginData({ ...loginData, password: e.target.value })
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
              <button
                type="submit"
                className="w-full rounded-lg bg-slate-900 text-white py-2 font-medium hover:bg-slate-800 transition"
              >
                {loading ? "Processing..." : "Login"}
              </button>
            </form>

            <button
              onClick={handleProfile}
              className="mt-2 w-full rounded-lg border border-slate-300 py-2 text-sm font-medium hover:bg-slate-50"
            >
              Get Profile (Protected)
            </button>

            {token && (
              <p className="mt-2 text-xs text-emerald-600">
                ✅ Logged in. JWT stored in memory.
              </p>
            )}
          </div>

          {/* Output */}
          <div className="bg-slate-900 text-slate-100 text-xs rounded-lg p-3 max-h-40 overflow-auto">
            {output || "API responses will appear here."}
          </div>
        </div>
      </div>
    </div>
  );
}
