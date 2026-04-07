import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { clearToken, getCurrentUser } from "../lib/auth";

const linkClass = ({ isActive }) =>
  isActive
    ? "rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition"
    : "rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-white/20 hover:bg-white/10";

function Layout() {
  const navigate = useNavigate();
  const user = getCurrentUser();

  function handleLogout() {
    clearToken();
    navigate("/login", { replace: true });
  }

  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.16),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(34,197,94,0.12),_transparent_28%),linear-gradient(180deg,_#020617_0%,_#0f172a_55%,_#111827_100%)]" />
      <div className="absolute inset-0 -z-10 opacity-30 [background-image:linear-gradient(rgba(148,163,184,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.07)_1px,transparent_1px)] [background-size:56px_56px]" />

      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <header className="rounded-[2rem] border border-white/10 bg-white/5 px-5 py-4 shadow-2xl shadow-slate-950/30 backdrop-blur lg:px-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">
                Vendor Ordering System
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Operations Dashboard
              </h1>
              <p className="mt-2 text-sm text-slate-400">
                Signed in as {user?.username || "User"} ({user?.role || "USER"})
              </p>
            </div>

            <button
              className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-white/20 hover:bg-white/10"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>

          <nav className="mt-6 flex flex-wrap gap-3">
            <NavLink to="/dashboard" end className={linkClass}>
              Home
            </NavLink>
            <NavLink to="/dashboard/products" className={linkClass}>
              Products
            </NavLink>
            <NavLink to="/dashboard/vendors" className={linkClass}>
              Vendors
            </NavLink>
            <NavLink to="/dashboard/orders" className={linkClass}>
              Orders
            </NavLink>
          </nav>
        </header>

        <main className="flex-1 py-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;
