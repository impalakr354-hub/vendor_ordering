import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api, { getErrorMessage } from "../lib/api";
import { isAdmin, setAuthSession } from "../lib/auth";

const trustPoints = [
  "Secure JWT authentication",
  "Fast access to vendor, product, and order tools",
  "Clean dashboard for day-to-day operations",
];

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ identifier: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams({
        identifier: form.identifier.trim(),
        password: form.password,
      });
      const response = await api.post(`/auth/login?${params.toString()}`);
      setAuthSession(response.data);
      navigate(isAdmin() ? "/dashboard" : "/dashboard/orders", {
        replace: true,
      });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.18),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(34,197,94,0.14),_transparent_25%),linear-gradient(180deg,_#020617_0%,_#0f172a_52%,_#111827_100%)]" />
      <div className="absolute inset-0 -z-10 opacity-30 [background-image:linear-gradient(rgba(148,163,184,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.07)_1px,transparent_1px)] [background-size:56px_56px]" />

      <div className="mx-auto grid min-h-screen w-full max-w-7xl items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div className="lg:col-span-2 flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-300">
            Authentication
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-white/25 hover:bg-white/10"
          >
            Back to landing
          </Link>
        </div>

        <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-slate-950/30 backdrop-blur-lg lg:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">
            Vendor Ordering System
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Sign in to keep purchasing work moving.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
            Access the vendor dashboard, create orders, and manage products from
            one secure workspace.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Today&apos;s orders
              </p>
              <p className="mt-3 text-3xl font-semibold text-white">18</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Active vendors
              </p>
              <p className="mt-3 text-3xl font-semibold text-white">12</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Product catalog
              </p>
              <p className="mt-3 text-3xl font-semibold text-white">47</p>
            </div>
          </div>

          <div className="mt-8 rounded-[1.75rem] border border-cyan-400/15 bg-gradient-to-br from-cyan-400/15 via-white/5 to-emerald-400/10 p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-200">
              What you get
            </p>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              {trustPoints.map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-2.5 w-2.5 shrink-0 rounded-full bg-cyan-300" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-2xl shadow-cyan-950/20 backdrop-blur-lg">
          <form
            className="rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-6 sm:p-8"
            autoComplete="off"
            onSubmit={handleSubmit}
          >
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">
                Secure access
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-white">
                Sign In
              </h2>
              <p className="text-sm leading-6 text-slate-400">
                Use your email or username with your password to enter the
                dashboard.
              </p>
            </div>

            <div className="mt-8 space-y-5">
              <label className="block space-y-2">
                <span className="text-sm font-medium text-slate-200">
                  Email or Username
                </span>
                <input
                  type="text"
                  name="identifier"
                  value={form.identifier}
                  onChange={handleChange}
                  required
                  autoComplete="username"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20"
                  placeholder="Enter email or username"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-medium text-slate-200">
                  Password
                </span>
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  autoComplete="new-password"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20"
                  placeholder="Enter your password"
                />
              </label>

              {error && (
                <div className="rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">
                  {error}
                </div>
              )}

              <button
                className="inline-flex w-full items-center justify-center rounded-2xl bg-cyan-400 px-5 py-3.5 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-70"
                disabled={loading}
                type="submit"
              >
                {loading ? "Signing in..." : "Login"}
              </button>
            </div>

            <p className="mt-6 text-sm text-slate-400">
              New user?{" "}
              <Link
                to="/register"
                className="font-semibold text-cyan-300 transition hover:text-cyan-200"
              >
                Create account
              </Link>
            </p>
          </form>
        </section>
      </div>
    </div>
  );
}

export default Login;
