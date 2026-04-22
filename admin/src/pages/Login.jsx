import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState(localStorage.getItem("lastEmail") || "");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      let data;

      try {
        data = await res.json();
      } catch {
        throw new Error("Invalid JSON from server");
      }

      console.log("LOGIN RESPONSE:", data);

      if (!res.ok) {
        alert(data.message || "Login failed");
        return;
      }

      if (!data.token || !data.user) {
        alert("Backend negrąžina token/user");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("lastEmail", email);

      if (data.user.role === "admin") {
        navigate("/admin/projects");
      } else {
        navigate("/projects");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  const handleGuest = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/projects");
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0b1020] flex items-center justify-center px-4 py-8">
      {/* GALAXY BACKGROUND */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(88,101,242,0.28),_transparent_28%),radial-gradient(circle_at_80%_20%,_rgba(168,85,247,0.22),_transparent_24%),radial-gradient(circle_at_20%_80%,_rgba(59,130,246,0.18),_transparent_26%),linear-gradient(180deg,_#0b1020_0%,_#131a2f_55%,_#1a1f38_100%)]" />
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#ffffff_0.7px,transparent_0.7px)] [background-size:22px_22px]" />
        <div className="absolute -top-20 -left-16 h-56 w-56 sm:h-72 sm:w-72 rounded-full bg-[#5865f2]/20 blur-3xl" />
        <div className="absolute top-1/3 -right-16 h-56 w-56 sm:h-80 sm:w-80 rounded-full bg-fuchsia-500/15 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-48 w-48 sm:h-72 sm:w-72 rounded-full bg-cyan-400/10 blur-3xl" />
      </div>

      {/* CARD */}
      <div className="relative z-10 w-full max-w-sm sm:max-w-md bg-[#2b2d31]/90 backdrop-blur-md rounded-2xl shadow-2xl border border-[#ffffff14] p-5 sm:p-7">
        <div className="text-center mb-6">
          <h1 className="text-xl sm:text-2xl font-semibold text-white">
            Welcome
          </h1>
          <p className="text-sm text-gray-300 mt-1">
            We’re so excited to see you
          </p>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-4" autoComplete="on">
          <div>
            <label className="text-xs text-gray-300 font-semibold">
              EMAIL
            </label>
            <input
              type="email"
              name="email"
              autoComplete="username"
              className="w-full mt-1 px-3 py-2.5 bg-[#1e1f22]/95 text-white rounded-md outline-none border border-transparent focus:border-[#5865f2]"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="text-xs text-gray-300 font-semibold">
              PASSWORD
            </label>
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              className="w-full mt-1 px-3 py-2.5 bg-[#1e1f22]/95 text-white rounded-md outline-none border border-transparent focus:border-[#5865f2]"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            disabled={loading}
            className="w-full mt-2 py-2.5 bg-[#5865f2] hover:bg-[#4752c4] text-white font-medium rounded-md transition"
          >
            {loading ? "Loading..." : "Log In"}
          </button>
        </form>

        <button
          onClick={handleGuest}
          className="w-full mt-3 py-2.5 bg-gray-600/90 hover:bg-gray-500 text-white font-medium rounded-md transition"
        >
          Continue as Guest
        </button>

        <p className="text-center text-xs text-gray-300 mt-5">
          Need an account?{" "}
          <Link to="/register" className="text-[#8ea1ff] hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}