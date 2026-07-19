import { useState } from "react";
import { useLocation } from "wouter";
import { authClient } from "../../lib/auth";
import { Loader2 } from "lucide-react";

export default function AdminLoginPage() {
  const [, navigate] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const { error: signInError } = await authClient.signIn.email({ email, password });
    setLoading(false);
    if (signInError) {
      setError(signInError.message ?? "Invalid email or password.");
      return;
    }
    navigate("/admin");
  };

  return (
    <div className="min-h-screen bg-[var(--ink)] flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <p className="text-[11px] uppercase tracking-[0.3em] text-[var(--brass)] mb-3 text-center">
          Studio Admin
        </p>
        <h1 className="font-serif-display text-white text-3xl text-center mb-8">
          Damien Boyle Interior Design
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-[11px] uppercase tracking-[0.15em] text-white/50 mb-2">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/5 border border-white/15 focus:border-[var(--brass)] outline-none text-white px-4 py-3 text-sm transition-colors"
            />
          </div>
          <div>
            <label className="block text-[11px] uppercase tracking-[0.15em] text-white/50 mb-2">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white/5 border border-white/15 focus:border-[var(--brass)] outline-none text-white px-4 py-3 text-sm transition-colors"
            />
          </div>

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-[var(--brass)] hover:bg-[var(--brass-dark)] disabled:opacity-60 text-white text-[12px] uppercase tracking-[0.2em] font-medium py-4 transition-colors"
          >
            {loading && <Loader2 size={16} className="animate-spin" />}
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
