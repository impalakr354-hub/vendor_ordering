import { Link } from "react-router-dom";

const metrics = [
  {
    value: "03",
    label: "Core modules",
    detail: "Vendors, products, and orders in one flow.",
  },
  {
    value: "24/7",
    label: "Access dashboard",
    detail: "Keep operations moving from any device.",
  },
  {
    value: "JWT",
    label: "Protected login",
    detail: "Secure sessions for authenticated users.",
  },
];

const features = [
  {
    title: "Vendor Directory",
    description:
      "Store suppliers, locations, and contact details in a searchable system.",
  },
  {
    title: "Product Management",
    description:
      "Link products to vendors and keep pricing, availability, and records aligned.",
  },
  {
    title: "Order Tracking",
    description:
      "Capture quantity and total values quickly, then review status with less effort.",
  },
];

const workflow = [
  "Create vendors and products in minutes.",
  "Sign in securely with token-based authentication.",
  "Place and review orders from a single dashboard.",
];

function Landing() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.16),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(34,197,94,0.14),_transparent_28%),linear-gradient(180deg,_#020617_0%,_#0f172a_48%,_#111827_100%)]" />
      <div className="absolute inset-0 -z-10 opacity-30 [background-image:linear-gradient(rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.08)_1px,transparent_1px)] [background-size:56px_56px]" />

      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 px-5 py-4 shadow-2xl shadow-slate-950/30 backdrop-blur md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">
              Vendor Ordering System
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Smarter purchasing workflow
            </h2>
          </div>

          <nav className="flex flex-wrap gap-3">
            <Link
              to="/login"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-100 transition hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/10"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-300"
            >
              Register
            </Link>
          </nav>
        </header>

        <main className="grid flex-1 items-center gap-10 py-10 lg:grid-cols-[1.1fr_0.9fr] lg:py-16">
          <section className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-200">
              Fast setup. Clear ordering. Better control.
            </span>

            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Run vendor operations with speed, clarity, and less manual work.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Manage vendors, products, and orders from a single dashboard. The
              system is built for quick onboarding, role-based access, and a
              clean workflow that reduces spreadsheet chaos.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/register"
                className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-300"
              >
                Get Started
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/10"
              >
                I Have an Account
              </Link>
            </div>

            <div
              className="mt-8 grid gap-4 sm:grid-cols-3"
              aria-label="Project highlights"
            >
              {metrics.map((metric) => (
                <article
                  key={metric.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur"
                >
                  <strong className="block text-2xl font-semibold text-white">
                    {metric.value}
                  </strong>
                  <span className="mt-2 block text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
                    {metric.label}
                  </span>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {metric.detail}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="relative">
            <div className="absolute inset-x-8 top-6 -z-10 h-32 rounded-full bg-cyan-400/20 blur-3xl" />
            <div className="absolute inset-x-16 bottom-4 -z-10 h-32 rounded-full bg-emerald-400/20 blur-3xl" />

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-2xl shadow-cyan-950/20 backdrop-blur">
              <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/60 p-5">
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">
                      Live overview
                    </p>
                    <h3 className="mt-2 text-xl font-semibold text-white">
                      Today&apos;s operations
                    </h3>
                  </div>
                  <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-200">
                    Online
                  </span>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-slate-400">Active vendors</p>
                    <p className="mt-2 text-3xl font-semibold text-white">12</p>
                    <p className="mt-2 text-sm text-slate-400">
                      Vendor records are organized and searchable.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-slate-400">Products ready</p>
                    <p className="mt-2 text-3xl font-semibold text-white">47</p>
                    <p className="mt-2 text-sm text-slate-400">
                      Pricing and inventory details stay in sync.
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/15 via-white/5 to-emerald-400/10 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm text-slate-300">
                        Today&apos;s orders
                      </p>
                      <p className="mt-1 text-3xl font-semibold text-white">
                        18
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-slate-300">Next action</p>
                      <p className="mt-1 text-base font-semibold text-white">
                        Place a new order
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <section className="grid gap-4 lg:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-slate-950/20 backdrop-blur"
            >
              <h3 className="text-lg font-semibold text-white">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                {feature.description}
              </p>
            </article>
          ))}
        </section>

        <section className="mt-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-slate-950/20 backdrop-blur md:flex md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">
              Built for your backend
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white">
              Secure login, simple forms, and direct API integration.
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              Register, sign in, and manage the full vendor ordering flow
              without a heavy setup process. This frontend is wired to your
              Spring Boot backend on port 9090.
            </p>
          </div>

          <div className="mt-5 flex flex-col gap-2 text-sm text-slate-300 md:mt-0">
            {workflow.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-2.5 w-2.5 shrink-0 rounded-full bg-cyan-300" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Landing;
