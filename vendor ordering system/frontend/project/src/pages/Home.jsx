import { Link } from "react-router-dom";
import { isAdmin } from "../lib/auth";

function Home() {
  const admin = isAdmin();

  return (
    <section className="space-y-6">
      <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">
          Dashboard overview
        </p>
        <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Manage vendors, products, and customer orders from one place.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-300">
              This workspace keeps the purchasing flow simple for authenticated
              users while preserving admin-only controls for data creation.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 md:min-w-[22rem]">
            <div className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Workflow
              </p>
              <p className="mt-2 text-lg font-semibold text-white">Simple</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Access
              </p>
              <p className="mt-2 text-lg font-semibold text-white">JWT</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Status
              </p>
              <p className="mt-2 text-lg font-semibold text-emerald-300">
                Live
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <article className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-slate-950/20 backdrop-blur">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">
            Welcome
          </p>
          <h3 className="mt-3 text-xl font-semibold text-white">
            Everything starts here.
          </h3>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Use the dashboard tabs to move between vendors, products, and orders
            without losing context.
          </p>
        </article>

        <article className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-slate-950/20 backdrop-blur">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">
            Quick start
          </p>
          <h3 className="mt-3 text-xl font-semibold text-white">
            Fast path to useful data.
          </h3>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Add vendors, create products, and place orders in that sequence for
            the cleanest workflow.
          </p>
        </article>

        <article className="rounded-3xl border border-emerald-400/20 bg-gradient-to-br from-emerald-400/10 to-cyan-400/10 p-6 shadow-lg shadow-slate-950/20 backdrop-blur">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-200">
            Role access
          </p>
          <h3 className="mt-3 text-xl font-semibold text-white">
            Permissions stay enforced.
          </h3>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Admin users can create vendors and products, while all authenticated
            users can view records and place orders.
          </p>
        </article>
      </div>

      <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-lg shadow-slate-950/20 backdrop-blur sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">
          {admin ? "Admin actions" : "Your next steps"}
        </p>
        <h3 className="mt-3 text-2xl font-semibold text-white">
          {admin
            ? "Start managing vendors and products now."
            : "Review records and place new orders quickly."}
        </h3>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {admin && (
            <Link
              to="/dashboard/vendors"
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:border-white/20 hover:bg-white/10"
            >
              Add Vendor
            </Link>
          )}
          {admin && (
            <Link
              to="/dashboard/products"
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:border-white/20 hover:bg-white/10"
            >
              Add Product
            </Link>
          )}
          <Link
            to="/dashboard/orders"
            className="rounded-2xl bg-cyan-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-300"
          >
            Place Order
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Home;
