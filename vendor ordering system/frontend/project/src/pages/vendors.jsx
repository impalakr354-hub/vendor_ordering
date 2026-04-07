import { useEffect, useMemo, useState } from "react";
import ConfirmDialog from "../components/ConfirmDialog";
import { useToast } from "../components/ToastProvider";
import api, { getErrorMessage } from "../lib/api";

const PAGE_SIZE = 5;

function Vendors() {
  const [vendors, setVendors] = useState([]);
  const [form, setForm] = useState({ name: "", location: "" });
  const [editingVendorId, setEditingVendorId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pendingDeleteId, setPendingDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const vendorCount = vendors.length;
  const toast = useToast();

  async function loadVendors() {
    setLoading(true);
    setError("");
    try {
      const response = await api.get("/vendors");
      setVendors(response.data);
    } catch (err) {
      const message = getErrorMessage(err);
      setError(message);
      toast.error("Failed to load vendors", message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadVendors();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const payload = {
        name: form.name.trim(),
        location: form.location.trim(),
      };

      if (editingVendorId) {
        await api.put(`/vendors/${editingVendorId}`, payload);
        toast.success("Vendor updated", "Vendor details saved successfully.");
      } else {
        await api.post("/vendors", payload);
        toast.success("Vendor created", "New vendor added successfully.");
      }

      setForm({ name: "", location: "" });
      setEditingVendorId(null);
      await loadVendors();
    } catch (err) {
      const message = getErrorMessage(err);
      setError(message);
      toast.error("Unable to save vendor", message);
    } finally {
      setSubmitting(false);
    }
  }

  function startEdit(vendor) {
    setEditingVendorId(vendor.id);
    setForm({ name: vendor.name || "", location: vendor.location || "" });
  }

  function cancelEdit() {
    setEditingVendorId(null);
    setForm({ name: "", location: "" });
    setError("");
  }

  function handleDelete(vendorId) {
    setPendingDeleteId(vendorId);
  }

  async function confirmDelete() {
    if (!pendingDeleteId) {
      return;
    }

    setDeleting(true);
    setError("");
    try {
      await api.delete(`/vendors/${pendingDeleteId}`);
      toast.success("Vendor deleted", "Vendor removed successfully.");
      if (editingVendorId === pendingDeleteId) {
        cancelEdit();
      }
      await loadVendors();
    } catch (err) {
      const message = getErrorMessage(err);
      setError(message);
      toast.error("Unable to delete vendor", message);
    } finally {
      setDeleting(false);
      setPendingDeleteId(null);
    }
  }

  const filteredVendors = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) {
      return vendors;
    }

    return vendors.filter((vendor) => {
      return [vendor.id, vendor.name, vendor.location]
        .join(" ")
        .toLowerCase()
        .includes(query);
    });
  }, [vendors, searchTerm]);

  const totalPages = Math.max(1, Math.ceil(filteredVendors.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedVendors = filteredVendors.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  return (
    <section className="space-y-6">
      <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur sm:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">
              Vendor directory
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Keep vendor records organized and easy to update.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-300">
              Add supplier names and locations, then use the directory when
              building products or planning orders.
            </p>
          </div>

          <button
            className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-white/20 hover:bg-white/10"
            onClick={loadVendors}
          >
            Refresh data
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <article className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-lg shadow-slate-950/20 backdrop-blur">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Vendors
          </p>
          <p className="mt-3 text-4xl font-semibold text-white">
            {vendorCount}
          </p>
        </article>
        <article className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-lg shadow-slate-950/20 backdrop-blur">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Locations tracked
          </p>
          <p className="mt-3 text-4xl font-semibold text-white">
            {vendorCount ? "1+" : "0"}
          </p>
        </article>
        <article className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-lg shadow-slate-950/20 backdrop-blur">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Directory status
          </p>
          <p className="mt-3 text-4xl font-semibold text-emerald-300">
            {loading ? "Syncing" : "Ready"}
          </p>
        </article>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <form
          className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-lg shadow-slate-950/20 backdrop-blur sm:p-8"
          onSubmit={handleSubmit}
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">
              Add vendor
            </p>
            <h3 className="mt-3 text-2xl font-semibold text-white">
              {editingVendorId ? "Edit Vendor" : "Create Vendor"}
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              Any authenticated user can manage vendors.
            </p>
          </div>

          <div className="mt-6 space-y-5">
            <label className="block space-y-2">
              <span className="text-sm font-medium text-slate-200">Name</span>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20"
                placeholder="Vendor name"
              />
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-medium text-slate-200">Location</span>
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                required
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20"
                placeholder="City or branch location"
              />
            </label>

            {error && (
              <div className="rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">
                {error}
              </div>
            )}

            <button
              className="inline-flex w-full items-center justify-center rounded-2xl bg-cyan-400 px-5 py-3.5 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-70"
              disabled={submitting}
              type="submit"
            >
              {submitting
                ? "Saving..."
                : editingVendorId
                  ? "Update Vendor"
                  : "Create Vendor"}
            </button>

            {editingVendorId && (
              <button
                className="inline-flex w-full items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-semibold text-slate-100 transition hover:border-white/25 hover:bg-white/10"
                onClick={cancelEdit}
                type="button"
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>

        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-lg shadow-slate-950/20 backdrop-blur sm:p-8">
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">
                Vendor records
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-white">
                Directory list
              </h3>
            </div>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-300">
              {filteredVendors.length} entries
            </span>
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <input
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-slate-100 outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20 sm:max-w-xs"
              onChange={(event) => {
                setSearchTerm(event.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by id, name, location"
              value={searchTerm}
            />

            <div className="flex items-center gap-2 text-sm text-slate-300">
              <button
                className="rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 font-semibold transition hover:border-white/25 hover:bg-white/10 disabled:opacity-50"
                disabled={safePage === 1}
                onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                type="button"
              >
                Prev
              </button>
              <span>
                Page {safePage} / {totalPages}
              </span>
              <button
                className="rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 font-semibold transition hover:border-white/25 hover:bg-white/10 disabled:opacity-50"
                disabled={safePage === totalPages}
                onClick={() =>
                  setCurrentPage((page) => Math.min(totalPages, page + 1))
                }
                type="button"
              >
                Next
              </button>
            </div>
          </div>

          {error && (
            <div className="mt-4 rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">
              {error}
            </div>
          )}

          <div className="mt-5 overflow-x-auto rounded-2xl border border-white/10">
            <table className="min-w-full border-collapse">
              <thead className="bg-white/5">
                <tr>
                  <th className="border-b border-white/10 px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                    ID
                  </th>
                  <th className="border-b border-white/10 px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                    Name
                  </th>
                  <th className="border-b border-white/10 px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                    Location
                  </th>
                  <th className="border-b border-white/10 px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {loading && (
                  <tr>
                    <td className="px-4 py-4 text-slate-300" colSpan={4}>
                      Loading vendors...
                    </td>
                  </tr>
                )}
                {!loading && filteredVendors.length === 0 && (
                  <tr>
                    <td className="px-4 py-4 text-slate-300" colSpan={4}>
                      No matching vendors found.
                    </td>
                  </tr>
                )}
                {paginatedVendors.map((vendor) => (
                  <tr key={vendor.id} className="border-t border-white/10">
                    <td className="px-4 py-4 text-slate-200">{vendor.id}</td>
                    <td className="px-4 py-4 text-slate-200">{vendor.name}</td>
                    <td className="px-4 py-4 text-slate-200">
                      {vendor.location}
                    </td>
                    <td className="px-4 py-4 text-slate-200">
                      <div className="flex gap-2">
                        <button
                          className="rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-100 transition hover:border-white/25 hover:bg-white/10"
                          onClick={() => startEdit(vendor)}
                          type="button"
                        >
                          Edit
                        </button>
                        <button
                          className="rounded-xl border border-rose-400/30 bg-rose-400/10 px-3 py-1.5 text-xs font-semibold text-rose-200 transition hover:bg-rose-400/20"
                          onClick={() => handleDelete(vendor.id)}
                          type="button"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <ConfirmDialog
        cancelLabel="Keep"
        confirmLabel="Delete"
        description="This will permanently delete the vendor record."
        loading={deleting}
        onCancel={() => setPendingDeleteId(null)}
        onConfirm={confirmDelete}
        open={Boolean(pendingDeleteId)}
        title="Delete vendor?"
      />
    </section>
  );
}

export default Vendors;
