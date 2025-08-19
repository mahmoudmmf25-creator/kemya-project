import "../styles/globals.css";
import Link from "next/link";
export default function RootLayout({ children }: { children: React.ReactNode })
{
return (
<html lang="ar" dir="rtl">
<body className="min-h-screen bg-white text-gray-900">
<header className="border-b">
<div className="container mx-auto px-4 py-4 flex items-center justifybetween">
<Link href="/" className="text-2xl font-bold"> كمية </Link>
<nav className="flex items-center gap-4">
<Link href="/products/list"> المنتجات </Link>
<Link href="/cart"> السلة </Link>
<Link href="/auth/login"> الدخول تسجيل </Link>
</nav>
</div>
</header>
<main className="container mx-auto px-4 py-8">{children}</main>
<footer className="border-t py-8 text-center text-sm text-gray-500">©
{new Date().getFullYear()} كمية </footer>
</body>
</html>
);
}