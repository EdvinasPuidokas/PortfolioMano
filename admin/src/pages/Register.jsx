import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
          confirmPassword,
        }),
      });

      const data = await res.json();
      console.log("REGISTER RESPONSE:", data);

      if (!res.ok) {
        alert(data.message || "Register failed");
        return;
      }

      localStorage.setItem("lastEmail", email);

      alert("Account created successfully");
      navigate("/login");
    } catch (err) {
      console.error(err);
      alert("Server error");
    } finally {
      setLoading(false);
    }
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
      <div className="relative z-10 w-full max-w-sm sm:max-w-md bg-[#2b2d31]/90 backdrop-blur-md border border-[#ffffff14] rounded-2xl shadow-2xl p-5 sm:p-7">
        <div className="text-center mb-6">
          <h1 className="text-xl sm:text-2xl font-semibold text-white">
            Create an account
          </h1>
          <p className="text-sm text-gray-300 mt-1"></p>
        </div>

        <form onSubmit={handleRegister} className="flex flex-col gap-4" autoComplete="on">
          <div>
            <label className="text-xs text-gray-300 font-semibold">
              USERNAME
            </label>
            <input
              type="text"
              name="name"
              autoComplete="name"
              className="
                w-full mt-1 px-3 py-2.5
                bg-[#1e1f22]/95 text-white
                rounded-md outline-none
                border border-transparent
                focus:border-[#5865f2]
              "
              placeholder="Username"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="text-xs text-gray-300 font-semibold">
              EMAIL
            </label>
            <input
              type="email"
              name="email"
              autoComplete="email"
              className="
                w-full mt-1 px-3 py-2.5
                bg-[#1e1f22]/95 text-white
                rounded-md outline-none
                border border-transparent
                focus:border-[#5865f2]
              "
              placeholder="Email"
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
              name="new-password"
              autoComplete="new-password"
              className="
                w-full mt-1 px-3 py-2.5
                bg-[#1e1f22]/95 text-white
                rounded-md outline-none
                border border-transparent
                focus:border-[#5865f2]
              "
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div>
            <label className="text-xs text-gray-300 font-semibold">
              CONFIRM PASSWORD
            </label>
            <input
              type="password"
              name="confirm-password"
              autoComplete="new-password"
              className="
                w-full mt-1 px-3 py-2.5
                bg-[#1e1f22]/95 text-white
                rounded-md outline-none
                border border-transparent
                focus:border-[#5865f2]
              "
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="
              w-full mt-2 py-2.5
              bg-[#5865f2] hover:bg-[#4752c4]
              text-white font-medium
              rounded-md transition
            "
          >
            {loading ? "Loading..." : "Register"}
          </button>
        </form>

        <p className="text-center text-xs text-gray-300 mt-5">
          Already have an account?{" "}
          <Link to="/login" className="text-[#8ea1ff] hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}