import { api } from "@/lib/api";
type Product = { id: string; title: string; price: number; images: string[];
description?: string };
export default async function ProductDetail({ params }: { params: { id:
string } }) {
const p = await api<Product>(`/products/${params.id}`);
return (
<article className="grid md:grid-cols-2 gap-6">
<div className="aspect-square bg-gray-100 rounded-xl" />
<div>
<h1 className="text-2xl font-bold mb-2">{p.title}</h1>
<div className="text-lg text-gray-700 mb-4">{p.price} EGP</div>
<p className="text-sm text-gray-600 mb-6">{p.description ?? " {"وصف المنتج
</p>
<form action="/cart" method="post">
<button className="px-5 py-3 rounded-xl bg-black text-white"> أضف
للسلة </button>
</form>
</div>
</article>
);
}