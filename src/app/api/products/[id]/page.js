import dbConnect from "@/lib/mongodb";
import Product from "@/lib/models/Product";
import { notFound } from "next/navigation";

export default async function ProductPage({ params }) {
  await dbConnect();
  const product = await Product.findById(params.id).lean();
  if (!product) return notFound();

  return (
    <main className="max-w-3xl mx-auto p-4 bg-white rounded-xl shadow">
      <h1 className="text-2xl font-bold">{product.name}</h1>
      <p className="text-gray-600 capitalize">{product.category}</p>
      <p className="mt-2">Price: ${product.price}</p>
      <p>Stock: {product.stock ?? 0}</p>
      {product.releaseDate && <p>Release: {new Date(product.releaseDate).toDateString()}</p>}
      {product.specifications && (
        <pre className="mt-3 bg-gray-50 p-3 rounded">
          {JSON.stringify(product.specifications, null, 2)}
        </pre>
      )}
    </main>
  );
}