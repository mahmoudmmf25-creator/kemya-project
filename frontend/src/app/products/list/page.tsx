import Link from "next/link";
import { api } from "@/lib/api";
type Product = { id: string; title: string; price: number; images: string[] };
export default async function ProductsListPage() {
const products = await api<Product[]>("/products");
return (
<div>
<h2 className="text-2xl font-bold mb- المنتجات كل<" 4 </h2>
<ul className="grid grid-cols-2 md:grid-cols-4 gap-4">
{products.map((p) => (
<li key={p.id} className="border rounded-xl p-3">
<div className="aspect-square bg-gray-100 rounded-lg mb-2" />
<div className="font-medium line-clamp-1">{p.title}</div>
<div className="text-sm text-gray-600">{p.price} EGP</div>
<Link className="inline-block mt-2 text-sm underline" href={`/
products/${p.id}`}> التفاصيل </Link>
</li>
))}
</ul>
</div>
);
}