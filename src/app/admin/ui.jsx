"use client";
import { useState } from "react";

export default function AdminUI({ initialProducts }) {
  const [products, setProducts] = useState(initialProducts || []);
  const [form, setForm] = useState({ name: "", category: "phones", price: "", stock: "" });
  const [busy, setBusy] = useState(false);

  async function addProduct() {
    setBusy(true);
    const r = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        category: form.category,
        price: Number(form.price),
        stock: Number(form.stock),
      }),
    });
    setBusy(false);
    if (!r.ok) {
      alert("Create failed");
      return;
    }
    const created = await r.json();
    setProducts([created, ...products]);
    setForm({ name: "", category: "phones", price: "", stock: "" });
  }

  async function delProduct(id) {
    const r = await fetch(/api/products/${id}, { method: "DELETE" });
    if (!r.ok) {
      alert("Delete failed");
      return;
    }
    setProducts(products.filter((p) => p._id !== id));
  }

  return (
    <main className="max-w-5xl mx-auto p-4 space-y-6">
      <section className="bg-white p-4 rounded-xl shadow space-y-3">
        <h2 className="text-xl font-semibold">Add product</h2>
        <div className="grid sm:grid-cols-4 gap-2">
          <input
            className="border p-2 rounded"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <select
            className="border p-2 rounded"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            <option value="phones">phones</option>
            <option value="laptops">laptops</option>
            <option value="accessories">accessories</option>
          </select>
          <input
            className="border p-2 rounded"
            placeholder="Price"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />
          <input
            className="border p-2 rounded"
            placeholder="Stock"
            value={form.stock}
            onChange={(e) => setForm({ ...form, stock: e.target.value })}
          />
        </div>
        <button
          disabled={busy}
          onClick={addProduct}
          className="px-4 py-2 rounded bg-black text-white disabled:opacity-60"
        >
          {busy ? "Saving..." : "Create"}
        </button>
      </section>

      <section className="bg-white p-4 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-3">All products</h2>
        <ul className="divide-y">
          {products.map((p) => (
            <li key={p._id} className="py-3 flex items-center justify-between">
              <div>
                <div className="font-medium">{p.name}</div>
                <div className="text-sm text-gray-600">
                  ${p.price} · {p.category} · stock {p.stock ?? 0}
                </div>
              </div>
              <button
                onClick={() => delProduct(p._id)}
                className="px-3 py-1 rounded border"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}