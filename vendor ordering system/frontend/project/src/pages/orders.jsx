import { useEffect, useMemo, useState } from "react";
import ConfirmDialog from "../components/ConfirmDialog";
import { useToast } from "../components/ToastProvider";
import api, { getErrorMessage } from "../lib/api";
import { isAdmin } from "../lib/auth";

const PAGE_SIZE = 5;

function Orders() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ productId: "", quantity: 1 });
  const [editingOrderId, setEditingOrderId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pendingDeleteId, setPendingDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const admin = isAdmin();
  const toast = useToast();
  const totalOrders = orders.length;
  const orderVolume = orders.reduce(
    (sum, order) => sum + Number(order.quantity || 0),
    0,
  );
  const orderValue = orders.reduce(
    (sum, order) => sum + Number(order.totalPrice || 0),
    0,
  );

  async function loadAll() {
    setLoading(true);
    setError("");
    try {
      const [ordersRes, productsRes] = await Promise.all([
        api.get("/orders"),
        api.get("/products"),
      ]);
      setOrders(ordersRes.data);
      setProducts(productsRes.data);
    } catch (err) {
      const message = getErrorMessage(err);
      setError(message);
      toast.error("Failed to load orders", message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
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
      const params = new URLSearchParams({
        productId: String(Number(form.productId)),
        quantity: String(Number(form.quantity)),
      });

      if (admin && editingOrderId) {
        await api.put(`/orders/${editingOrderId}?${params.toString()}`);
        toast.success("Order updated", "Order details saved successfully.");
      } else {
        await api.post(`/orders?${params.toString()}`);
        toast.success("Order placed", "New order created successfully.");
      }

      setForm({ productId: "", quantity: 1 });
      setEditingOrderId(null);
      await loadAll();
    } catch (err) {
      const message = getErrorMessage(err);
      setError(message);
      toast.error("Unable to save order", message);
    } finally {
      setSubmitting(false);
    }
  }

  function startEdit(order) {
    setEditingOrderId(order.id);
    setForm({
      productId: String(order.product?.id || ""),
      quantity: Number(order.quantity || 1),
    });
  }

  function cancelEdit() {
    setEditingOrderId(null);
    setForm({ productId: "", quantity: 1 });
    setError("");
  }

  function handleDelete(orderId) {
    setPendingDeleteId(orderId);
  }

  async function confirmDelete() {
    if (!pendingDeleteId) {
      return;
    }

    setDeleting(true);
    setError("");
    try {
      await api.delete(`/orders/${pendingDeleteId}`);
      toast.success("Order deleted", "Order removed successfully.");
      if (editingOrderId === pendingDeleteId) {
        cancelEdit();
      }
      await loadAll();
    } catch (err) {
      const message = getErrorMessage(err);
      setError(message);
      toast.error("Unable to delete order", message);
    } finally {
      setDeleting(false);
      setPendingDeleteId(null);
    }
  }

  const filteredOrders = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) {
      return orders;
    }

    return orders.filter((order) => {
      const productName = order.product?.name || "";
      return [order.id, productName, order.quantity, order.totalPrice]
        .join(" ")
        .toLowerCase()
        .includes(query);
    });
  }, [orders, searchTerm]);

  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedOrders = filteredOrders.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  return (
    <section className="space-y-6">
      <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur sm:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">
              Order management
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Track every customer order in one place.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-300">
              Place new orders, review totals, and keep the purchasing flow
              clear for every authenticated user.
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
            Total orders
          </p>
          <p className="mt-3 text-4xl font-semibold text-white">
            {totalOrders}
          </p>
        </article>
        <article className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-lg shadow-slate-950/20 backdrop-blur">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Units ordered
          </p>
          <p className="mt-3 text-4xl font-semibold text-white">
            {orderVolume}
          </p>
        </article>
        <article className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-lg shadow-slate-950/20 backdrop-blur">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Order value
          </p>
          <p className="mt-3 text-4xl font-semibold text-emerald-300">
            {orderValue.toFixed(2)}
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
              Create order
            </p>
            <h3 className="mt-3 text-2xl font-semibold text-white">
              {admin && editingOrderId ? "Edit Order" : "Place Order"}
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              Choose a product and quantity, then submit the request.
            </p>
          </div>

          <div className="mt-6 space-y-5">
            <label className="block space-y-2">
              <span className="text-sm font-medium text-slate-200">
                Product
              </span>
              <select
                name="productId"
                value={form.productId}
                onChange={handleChange}
                required
                disabled={loading || products.length === 0}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20 disabled:cursor-not-allowed disabled:opacity-70"
              >
                <option className="bg-slate-900" value="">
                  {loading ? "Loading products..." : "Select product"}
                </option>
                {products.map((product) => (
                  <option
                    key={product.id}
                    className="bg-slate-900"
                    value={product.id}
                  >
                    {product.name} ({Number(product.price).toFixed(2)})
                  </option>
                ))}
              </select>
              <p className="text-sm text-slate-400">
                {products.length === 0
                  ? "No products available. Ask ADMIN to add products first."
                  : "Pick one product to place this order."}
              </p>
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-medium text-slate-200">
                Quantity
              </span>
              <input
                type="number"
                name="quantity"
                min="1"
                value={form.quantity}
                onChange={handleChange}
                required
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20"
              />
            </label>

            {error && (
              <div className="rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">
                {error}
              </div>
            )}

            <button
              className="inline-flex w-full items-center justify-center rounded-2xl bg-cyan-400 px-5 py-3.5 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-70"
              disabled={submitting || loading || products.length === 0}
              type="submit"
            >
              {submitting
                ? "Saving..."
                : admin && editingOrderId
                  ? "Update Order"
                  : "Place Order"}
            </button>

            {admin && editingOrderId && (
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
                Order history
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-white">
                Review placed orders
              </h3>
            </div>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-300">
              {filteredOrders.length} records
            </span>
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <input
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-slate-100 outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20 sm:max-w-xs"
              onChange={(event) => {
                setSearchTerm(event.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by id, product, total"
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

          <div className="mt-5 overflow-x-auto rounded-2xl border border-white/10">
            <table className="min-w-full border-collapse">
              <thead className="bg-white/5">
                <tr>
                  <th className="border-b border-white/10 px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                    ID
                  </th>
                  <th className="border-b border-white/10 px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                    Product
                  </th>
                  <th className="border-b border-white/10 px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                    Qty
                  </th>
                  <th className="border-b border-white/10 px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                    Total
                  </th>
                  {admin && (
                    <th className="border-b border-white/10 px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                      Actions
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                {loading && (
                  <tr>
                    <td
                      className="px-4 py-4 text-slate-300"
                      colSpan={admin ? 5 : 4}
                    >
                      Loading orders...
                    </td>
                  </tr>
                )}
                {!loading && filteredOrders.length === 0 && (
                  <tr>
                    <td
                      className="px-4 py-4 text-slate-300"
                      colSpan={admin ? 5 : 4}
                    >
                      No matching orders found.
                    </td>
                  </tr>
                )}
                {paginatedOrders.map((order) => (
                  <tr key={order.id} className="border-t border-white/10">
                    <td className="px-4 py-4 text-slate-200">{order.id}</td>
                    <td className="px-4 py-4 text-slate-200">
                      {order.product?.name || "-"}
                    </td>
                    <td className="px-4 py-4 text-slate-200">
                      {order.quantity}
                    </td>
                    <td className="px-4 py-4 text-slate-200">
                      {Number(order.totalPrice).toFixed(2)}
                    </td>
                    {admin && (
                      <td className="px-4 py-4 text-slate-200">
                        <div className="flex gap-2">
                          <button
                            className="rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-100 transition hover:border-white/25 hover:bg-white/10"
                            onClick={() => startEdit(order)}
                            type="button"
                          >
                            Edit
                          </button>
                          <button
                            className="rounded-xl border border-rose-400/30 bg-rose-400/10 px-3 py-1.5 text-xs font-semibold text-rose-200 transition hover:bg-rose-400/20"
                            onClick={() => handleDelete(order.id)}
                            type="button"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    )}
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
        description="This will permanently delete the order record."
        loading={deleting}
        onCancel={() => setPendingDeleteId(null)}
        onConfirm={confirmDelete}
        open={Boolean(pendingDeleteId)}
        title="Delete order?"
      />
    </section>
  );
}

export default Orders;
