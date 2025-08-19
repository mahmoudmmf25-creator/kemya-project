import Link from "next/link";
export default function Home() {
return (
<section className="grid md:grid-cols-2 gap-6 items-center">
<div>
<h1 className="text-3xl md:text-5xl font-extrabold mb- الجملة سوق<" 4
الذكي </h1>
<p className="text-lg text-gray-600 mb- — والشركات للبيت الجملة أسعار أفضل<" 6
لحظي وتتبع سريع توصيل .</p>
<div className="flex gap-3">
<Link className="px-5 py-3 rounded-xl bg-black text-white" href="/
products/list"> الآن تسوق </Link>
<Link className="px-5 py-3 rounded-xl border" href="/collections/
offers"> اليوم عروض </Link>
</div>
</div>
<div className="rounded-2xl border p- وصور بنرات<" 6 </div>
</section>
);
}