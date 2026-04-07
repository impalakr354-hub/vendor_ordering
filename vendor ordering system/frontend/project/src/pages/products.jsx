import { useEffect, useMemo, useState } from "react";
import ConfirmDialog from "../components/ConfirmDialog";
import { useToast } from "../components/ToastProvider";
import api, { getErrorMessage } from "../lib/api";

const PAGE_SIZE = 5;

function Products() {
  const [products, setProducts] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", vendorId: "" });
  const [editingProductId, setEditingProductId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [vendorsLoading, setVendorsLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pendingDeleteId, setPendingDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const productCount = products.length;
  const toast = useToast();
  const averagePrice =
    products.length === 0
      ? 0
      : products.reduce((sum, product) => sum + Number(product.price || 0), 0) /
        products.length;

  async function loadAll() {
    setLoading(true);
    setVendorsLoading(true);
    setError("");
    try {
      const [productsRes, vendorsRes] = await Promise.all([
        api.get("/products"),
        api.get("/vendors"),
      ]);
      setProducts(productsRes.data);
      setVendors(vendorsRes.data);
    } catch (err) {
      const message = getErrorMessage(err);
      setError(message);
      toast.error("Failed to load products", message);
    } finally {
      setLoading(false);
      setVendorsLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  const selectedVendor = vendors.find(
    (vendor) => String(vendor.id) === String(form.vendorId),
  );

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    if (!form.vendorId) {
      setError("Please select a vendor before creating the product.");
      setSubmitting(false);
      return;
    }

    try {
      const payload = {
        name: form.name.trim(),
        price: Number(form.price),
        vendor: { id: Number(form.vendorId) },
      };

      if (editingProductId) {
        await api.put(`/products/${editingProductId}`, payload);
        toast.success("Product updated", "Product details saved successfully.");
      } else {
        await api.post("/products", payload);
        toast.success("Product created", "New product added successfully.");
      }

      setForm({ name: "", price: "", vendorId: "" });
      setEditingProductId(null);
      await loadAll();
    } catch (err) {
      const message = getErrorMessage(err);
      setError(message);
      toast.error("Unable to save product", message);
    } finally {
      setSubmitting(false);
    }
  }

  function startEdit(product) {
    setEditingProductId(product.id);
    setForm({
      name: product.name || "",
      price: String(product.price ?? ""),
      vendorId: String(product.vendor?.id || ""),
    });
  }

  function cancelEdit() {
    setEditingProductId(null);
    setForm({ name: "", price: "", vendorId: "" });
    setError("");
  }

  function handleDelete(productId) {
    setPendingDeleteId(productId);
  }

  async function confirmDelete() {
    if (!pendingDeleteId) {
      return;
    }

    setDeleting(true);
    setError("");
    try {
      await api.delete(`/products/${pendingDeleteId}`);
      toast.success("Product deleted", "Product removed successfully.");
      if (editingProductId === pendingDeleteId) {
        cancelEdit();
      }
      await loadAll();
    } catch (err) {
      const message = getErrorMessage(err);
      setError(message);
      toast.error("Unable to delete product", message);
    } finally {
      setDeleting(false);
      setPendingDeleteId(null);
    }
  }

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) {
      return products;
    }

    return products.filter((product) => {
      const vendorName = product.vendor?.name || "";
      return [product.id, product.name, vendorName, product.price]
        .join(" ")
        .toLowerCase()
        .includes(query);
    });
  }, [products, searchTerm]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / PAGE_SIZE),
  );
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  return (
    <section className="space-y-6">
      <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur sm:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">
              Product catalog
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Manage products and link them to vendors.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-300">
              Add inventory items, connect them to a vendor, and keep pricing
              visible for ordering.
            </p>
          </div>

          <button
            className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-white/20 hover:bg-white/10"
            onClick={loadAll}
          >
            Refresh data
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <article className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-lg shadow-slate-950/20 backdrop-blur">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Products
          </p>
          <p className="mt-3 text-4xl font-semibold text-white">
            {productCount}
          </p>
        </article>
        <article className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-lg shadow-slate-950/20 backdrop-blur">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Vendors available
          </p>
          <p className="mt-3 text-4xl font-semibold text-white">
            {vendors.length}
          </p>
        </article>
        <article className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-lg shadow-slate-950/20 backdrop-blur">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Average price
          </p>
          <p className="mt-3 text-4xl font-semibold text-emerald-300">
            {averagePrice.toFixed(2)}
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
              Add product
            </p>
            <h3 className="mt-3 text-2xl font-semibold text-white">
              {editingProductId ? "Edit Product" : "Create Product"}
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              Any authenticated user can manage products.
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
                placeholder="Product name"
              />
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-medium text-slate-200">Price</span>
              <input
                name="price"
                type="number"
                min="0"
                step="0.01"
                value={form.price}
                onChange={handleChange}
                required
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20"
                placeholder="0.00"
              />
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-medium text-slate-200">Vendor</span>
              <select
                name="vendorId"
                value={form.vendorId}
                onChange={handleChange}
                required
                disabled={vendorsLoading || vendors.length === 0}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20 disabled:cursor-not-allowed disabled:opacity-70"
              >
                <option className="bg-slate-900" value="">
                  {vendorsLoading ? "Loading vendors..." : "Select vendor"}
                </option>
                {vendors.map((vendor) => (
                  <option
                    key={vendor.id}
                    className="bg-slate-900"
                    value={vendor.id}
                  >
                    {vendor.name}
                  </option>
                ))}
              </select>
              <p className="text-sm text-slate-400">
                {vendors.length === 0 && !vendorsLoading
                  ? "No vendors found. Add a vendor first."
                  : selectedVendor
                    ? `Selected: ${selectedVendor.name}`
                    : "Choose the vendor that should supply this product."}
              </p>
            </label>

            {error && (
              <div className="rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">
                {error}
              </div>
            )}

            <button
              className="inline-flex w-full items-center justify-center rounded-2xl bg-cyan-400 px-5 py-3.5 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-70"
              disabled={submitting || vendorsLoading || vendors.length === 0}
              type="submit"
            >
              {submitting
                ? "Saving..."
                : editingProductId
                  ? "Update Product"
                  : "Create Product"}
            </button>

            {editingProductId && (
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
                Catalog view
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-white">
                Product listing
              </h3>
            </div>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-300">
              {filteredProducts.length} items · {vendors.length} vendors
            </span>
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <input
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-slate-100 outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20 sm:max-w-xs"
              onChange={(event) => {
                setSearchTerm(event.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by id, name, vendor"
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
                    Price
                  </th>
                  <th className="border-b border-white/10 px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                    Vendor
                  </th>
                  <th className="border-b border-white/10 px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {vendorsLoading && (
                  <tr>
                    <td className="px-4 py-4 text-slate-300" colSpan={5}>
                      Loading vendors...
                    </td>
                  </tr>
                )}
                {loading && !vendorsLoading && (
                  <tr>
                    <td className="px-4 py-4 text-slate-300" colSpan={5}>
                      Loading products...
                    </td>
                  </tr>
                )}
                {!loading && filteredProducts.length === 0 && (
                  <tr>
                    <td className="px-4 py-4 text-slate-300" colSpan={5}>
                      No matching products found.
                    </td>
                  </tr>
                )}
                {paginatedProducts.map((product) => (
                  <tr key={product.id} className="border-t border-white/10">
                    <td className="px-4 py-4 text-slate-200">{product.id}</td>
                    <td className="px-4 py-4 text-slate-200">{product.name}</td>
                    <td className="px-4 py-4 text-slate-200">
                      {Number(product.price).toFixed(2)}
                    </td>
                    <td className="px-4 py-4 text-slate-200">
                      {product.vendor?.name || "-"}
                    </td>
                    <td className="px-4 py-4 text-slate-200">
                      <div className="flex gap-2">
                        <button
                          className="rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-100 transition hover:border-white/25 hover:bg-white/10"
                          onClick={() => startEdit(product)}
                          type="button"
                        >
                          Edit
                        </button>
                        <button
                          className="rounded-xl border border-rose-400/30 bg-rose-400/10 px-3 py-1.5 text-xs font-semibold text-rose-200 transition hover:bg-rose-400/20"
                          onClick={() => handleDelete(product.id)}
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
        description="This will permanently delete the product record."
        loading={deleting}
        onCancel={() => setPendingDeleteId(null)}
        onConfirm={confirmDelete}
        open={Boolean(pendingDeleteId)}
        title="Delete product?"
      />
    </section>
  );
}

export default Products;
